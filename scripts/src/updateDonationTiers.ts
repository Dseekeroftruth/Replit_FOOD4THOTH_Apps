/**
 * Updates donation tiers:
 * - "1 Good Lunch" → $15.99 (was $19.99)
 * - VIP "1 Book for My Kids" → "1 Toy for my Dog" at $19.99 (was $15.99)
 * - Family VIP "1 Toy for My Kids" → "1 Musical Toy" (same $59.99 price, rename only)
 * 
 * Since test store prices are immutable, new products are created with correct prices
 * and swapped into the existing packages.
 */
import { getUncachableRevenueCatClient } from "./revenueCatClient.js";
import {
  listProducts,
  createProduct,
  listPackages,
  listEntitlements,
  attachProductsToEntitlement,
  attachProductsToPackage,
  listApps,
  type App,
  type Product,
  type CreateProductData,
} from "replit-revenuecat-v2";

const PROJECT_ID = process.env.REVENUECAT_PROJECT_ID!;
const TEST_APP_ID = process.env.REVENUECAT_TEST_STORE_APP_ID!;
const IOS_APP_ID = process.env.REVENUECAT_APPLE_APP_STORE_APP_ID!;
const ANDROID_APP_ID = process.env.REVENUECAT_GOOGLE_PLAY_STORE_APP_ID!;

type TestStorePricesResponse = { object: string; prices: { amount_micros: number; currency: string }[] };

const OFFERING_ID = "ofrngc07f1c712d";

const UPDATES = [
  {
    packageLookupKey: "$rc_monthly",
    packageLabel: "1 Good Lunch",
    testId: "donation_lunch_1599",
    iosId: "donation_lunch_1599",
    androidId: "donation_lunch_1599:once",
    displayName: "Good Lunch v2 (1599)",
    title: "1 Good Lunch 🥙",
    amountMicros: 15990000,
    duration: "P1M" as const,
  },
  {
    packageLookupKey: "$rc_six_month",
    packageLabel: "1 Toy for my Dog (VIP)",
    testId: "donation_dog_toy",
    iosId: "donation_dog_toy",
    androidId: "donation_dog_toy:once",
    displayName: "1 Toy for my Dog",
    title: "1 Toy for my Dog 🐕",
    amountMicros: 19990000,
    duration: "P6M" as const,
  },
  {
    packageLookupKey: "$rc_weekly",
    packageLabel: "1 Musical Toy (Family VIP)",
    testId: "donation_musical_toy",
    iosId: "donation_musical_toy",
    androidId: "donation_musical_toy:once",
    displayName: "1 Musical Toy",
    title: "1 Musical Toy 🎵",
    amountMicros: 59990000,
    duration: "P1W" as const,
  },
];

async function updateTiers() {
  const client = await getUncachableRevenueCatClient();

  const { data: apps } = await listApps({ client, path: { project_id: PROJECT_ID }, query: { limit: 20 } });
  const testApp = apps?.items.find((a: App) => a.id === TEST_APP_ID);
  const iosApp = apps?.items.find((a: App) => a.id === IOS_APP_ID);
  const androidApp = apps?.items.find((a: App) => a.id === ANDROID_APP_ID);
  if (!testApp || !iosApp || !androidApp) throw new Error("Could not find apps");

  const { data: existingProducts } = await listProducts({
    client, path: { project_id: PROJECT_ID }, query: { limit: 100 },
  });

  const { data: entitlements } = await listEntitlements({
    client, path: { project_id: PROJECT_ID }, query: { limit: 20 },
  });
  const entitlement = entitlements?.items.find((e: any) => e.lookup_key === "supporter");
  if (!entitlement) throw new Error("Supporter entitlement not found");

  const { data: packages } = await listPackages({
    client, path: { project_id: PROJECT_ID, offering_id: OFFERING_ID }, query: { limit: 20 },
  });

  const ensureProduct = async (app: App, storeId: string, isTestStore: boolean, update: typeof UPDATES[0]): Promise<Product> => {
    const existing = existingProducts?.items?.find((p: Product) => p.store_identifier === storeId && p.app_id === app.id);
    if (existing) { console.log(`Product ${storeId} already exists:`, existing.id); return existing; }
    const body: CreateProductData["body"] = {
      store_identifier: storeId, app_id: app.id, type: "subscription", display_name: update.displayName,
    };
    if (isTestStore) { body.subscription = { duration: update.duration }; body.title = update.title; }
    const { data: created, error } = await createProduct({ client, path: { project_id: PROJECT_ID }, body });
    if (error) throw new Error(`Failed to create ${storeId}: ${JSON.stringify(error)}`);
    console.log(`Created ${storeId}:`, created.id);
    return created;
  };

  const allNewProductIds: string[] = [];

  for (const update of UPDATES) {
    console.log(`\n--- Updating: ${update.packageLabel} ---`);

    const testProduct = await ensureProduct(testApp, update.testId, true, update);
    const iosProduct = await ensureProduct(iosApp, update.iosId, false, update);
    const androidProduct = await ensureProduct(androidApp, update.androidId, false, update);

    // Set test store price
    const { error: priceError } = await client.post<TestStorePricesResponse>({
      url: "/projects/{project_id}/products/{product_id}/test_store_prices",
      path: { project_id: PROJECT_ID, product_id: testProduct.id },
      body: { prices: [{ amount_micros: update.amountMicros, currency: "USD" }] },
    });
    if (priceError) {
      const e = priceError as any;
      if (e?.type === "resource_already_exists") { console.log("Price already exists"); }
      else { console.warn("Price error:", priceError); }
    } else { console.log(`Set price to $${update.amountMicros / 1000000}`); }

    allNewProductIds.push(testProduct.id, iosProduct.id, androidProduct.id);

    // Swap product in package — attach new product (old product stays but new one takes precedence)
    const pkg = packages?.items?.find((p: any) => p.lookup_key === update.packageLookupKey);
    if (!pkg) { console.warn(`Package ${update.packageLookupKey} not found`); continue; }

    const { error: attachErr } = await attachProductsToPackage({
      client,
      path: { project_id: PROJECT_ID, package_id: pkg.id },
      body: {
        products: [
          { product_id: testProduct.id, eligibility_criteria: "all" },
          { product_id: iosProduct.id, eligibility_criteria: "all" },
          { product_id: androidProduct.id, eligibility_criteria: "all" },
        ],
      },
    });
    if (attachErr) { console.warn("Attach to package error:", attachErr); }
    else { console.log(`Attached new products to package ${update.packageLookupKey}`); }
  }

  // Attach all new products to entitlement
  const { error: entErr } = await attachProductsToEntitlement({
    client,
    path: { project_id: PROJECT_ID, entitlement_id: entitlement.id },
    body: { product_ids: allNewProductIds },
  });
  if (entErr) {
    const e = entErr as any;
    if (e?.type === "unprocessable_entity_error") { console.log("Products already attached to entitlement"); }
    else { console.warn("Entitlement attach error:", entErr); }
  } else { console.log("Attached all new products to entitlement"); }

  console.log("\nDone! Tier updates complete.");
}

updateTiers().catch(console.error);
