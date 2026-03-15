/**
 * Detaches old products from packages and attaches the new updated ones.
 * Run AFTER updateDonationTiers.ts creates the new products.
 */
import { getUncachableRevenueCatClient } from "./revenueCatClient.js";
import {
  listPackages,
  listProducts,
  detachProductsFromPackage,
  attachProductsToPackage,
  type Product,
} from "replit-revenuecat-v2";

const PROJECT_ID = process.env.REVENUECAT_PROJECT_ID!;
const TEST_APP_ID = process.env.REVENUECAT_TEST_STORE_APP_ID!;
const IOS_APP_ID = process.env.REVENUECAT_APPLE_APP_STORE_APP_ID!;
const ANDROID_APP_ID = process.env.REVENUECAT_GOOGLE_PLAY_STORE_APP_ID!;
const OFFERING_ID = "ofrngc07f1c712d";

// Old store_identifiers to remove → New store_identifiers to add per package
const SWAPS = [
  {
    packageKey: "$rc_monthly",
    remove: { test: "donation_lunch", ios: "donation_lunch", android: "donation_lunch:once" },
    add:    { test: "donation_lunch_1599", ios: "donation_lunch_1599", android: "donation_lunch_1599:once" },
  },
  {
    packageKey: "$rc_six_month",
    remove: { test: "donation_book", ios: "donation_book", android: "donation_book:once" },
    add:    { test: "donation_dog_toy", ios: "donation_dog_toy", android: "donation_dog_toy:once" },
  },
  {
    packageKey: "$rc_weekly",
    remove: { test: "donation_toy", ios: "donation_toy", android: "donation_toy:once" },
    add:    { test: "donation_musical_toy", ios: "donation_musical_toy", android: "donation_musical_toy:once" },
  },
];

async function swap() {
  const client = await getUncachableRevenueCatClient();

  const { data: allProducts } = await listProducts({
    client, path: { project_id: PROJECT_ID }, query: { limit: 100 },
  });
  const products: Product[] = allProducts?.items ?? [];

  const findId = (storeId: string, appId: string) => {
    const p = products.find((p) => p.store_identifier === storeId && p.app_id === appId);
    if (!p) { console.warn(`Product not found: ${storeId} in app ${appId}`); return null; }
    return p.id;
  };

  const { data: packages } = await listPackages({
    client, path: { project_id: PROJECT_ID, offering_id: OFFERING_ID }, query: { limit: 20 },
  });

  for (const swap of SWAPS) {
    const pkg = packages?.items?.find((p: any) => p.lookup_key === swap.packageKey);
    if (!pkg) { console.warn(`Package ${swap.packageKey} not found`); continue; }
    console.log(`\n--- ${swap.packageKey} ---`);

    // Build remove list
    const removeIds: string[] = [];
    [
      [swap.remove.test, TEST_APP_ID],
      [swap.remove.ios, IOS_APP_ID],
      [swap.remove.android, ANDROID_APP_ID],
    ].forEach(([storeId, appId]) => {
      const id = findId(storeId, appId);
      if (id) removeIds.push(id);
    });

    if (removeIds.length) {
      const { error } = await detachProductsFromPackage({
        client,
        path: { project_id: PROJECT_ID, package_id: pkg.id },
        body: { product_ids: removeIds },
      });
      if (error) console.warn("Detach error:", JSON.stringify(error));
      else console.log(`Detached ${removeIds.length} old products`);
    }

    // Build add list
    const addProducts: { product_id: string; eligibility_criteria: string }[] = [];
    [
      [swap.add.test, TEST_APP_ID],
      [swap.add.ios, IOS_APP_ID],
      [swap.add.android, ANDROID_APP_ID],
    ].forEach(([storeId, appId]) => {
      const id = findId(storeId, appId);
      if (id) addProducts.push({ product_id: id, eligibility_criteria: "all" });
    });

    if (addProducts.length) {
      const { error } = await attachProductsToPackage({
        client,
        path: { project_id: PROJECT_ID, package_id: pkg.id },
        body: { products: addProducts as any },
      });
      if (error) console.warn("Attach error:", JSON.stringify(error));
      else console.log(`Attached ${addProducts.length} new products`);
    }
  }

  console.log("\nSwap complete!");
}

swap().catch(console.error);
