import { getUncachableRevenueCatClient } from "./revenueCatClient.js";
import {
  listProjects,
  createProject,
  listApps,
  createApp,
  listAppPublicApiKeys,
  listProducts,
  createProduct,
  listEntitlements,
  createEntitlement,
  attachProductsToEntitlement,
  listOfferings,
  createOffering,
  updateOffering,
  listPackages,
  createPackages,
  attachProductsToPackage,
  type App,
  type Product,
  type Project,
  type Entitlement,
  type Offering,
  type Package,
  type CreateProductData,
} from "replit-revenuecat-v2";

const PROJECT_NAME = "Glo-CALCULATO";
const APP_STORE_APP_NAME = "Glo-CALCULATO iOS";
const APP_STORE_BUNDLE_ID = "com.food4thoth.glocalculato";
const PLAY_STORE_APP_NAME = "Glo-CALCULATO Android";
const PLAY_STORE_PACKAGE_NAME = "com.food4thoth.glocalculato";

const ENTITLEMENT_IDENTIFIER = "supporter";
const ENTITLEMENT_DISPLAY_NAME = "Supporter";

const OFFERING_IDENTIFIER = "default";
const OFFERING_DISPLAY_NAME = "Donations";

type DonationTier = {
  id: string;
  playStoreId: string;
  displayName: string;
  title: string;
  emoji: string;
  amountMicros: number;
  packageId: string;
  packageDisplayName: string;
  duration: string;
};

const DONATION_TIERS: DonationTier[] = [
  {
    id: "donation_coffee",
    playStoreId: "donation_coffee:once",
    displayName: "1 Good Coffee",
    title: "1 Good Coffee ☕",
    emoji: "☕",
    amountMicros: 4990000,
    packageId: "$rc_annual",
    packageDisplayName: "1 Good Coffee",
    duration: "P1Y",
  },
  {
    id: "donation_lunch",
    playStoreId: "donation_lunch:once",
    displayName: "1 Good Lunch",
    title: "1 Good Lunch 🥙",
    emoji: "🥙",
    amountMicros: 19990000,
    packageId: "$rc_monthly",
    packageDisplayName: "1 Good Lunch",
    duration: "P1M",
  },
  {
    id: "donation_book",
    playStoreId: "donation_book:once",
    displayName: "1 Book for My Kids",
    title: "1 Book for My Kids 📙",
    emoji: "📙",
    amountMicros: 15990000,
    packageId: "$rc_six_month",
    packageDisplayName: "1 Book for My Kids",
    duration: "P6M",
  },
  {
    id: "donation_meal",
    playStoreId: "donation_meal:once",
    displayName: "1 Healthy Family Meal",
    title: "1 Healthy Family Meal 🍲",
    emoji: "🍲",
    amountMicros: 49990000,
    packageId: "$rc_three_month",
    packageDisplayName: "1 Healthy Family Meal",
    duration: "P3M",
  },
  {
    id: "donation_toy",
    playStoreId: "donation_toy:once",
    displayName: "1 Toy for My Kids",
    title: "1 Toy for My Kids 🧸",
    emoji: "🧸",
    amountMicros: 59990000,
    packageId: "$rc_weekly",
    packageDisplayName: "1 Toy for My Kids",
    duration: "P1W",
  },
  {
    id: "donation_value",
    playStoreId: "donation_value:once",
    displayName: "I Understand the Real App Value",
    title: "I Understand the Real App Value ❤️",
    emoji: "❤️",
    amountMicros: 99990000,
    packageId: "$rc_lifetime",
    packageDisplayName: "Real App Value",
    duration: "P1Y",
  },
];

type TestStorePricesResponse = {
  object: string;
  prices: { amount_micros: number; currency: string }[];
};

async function seedRevenueCat() {
  const client = await getUncachableRevenueCatClient();

  // --- Project ---
  let project: Project;
  const { data: existingProjects, error: listProjectsError } =
    await listProjects({ client, query: { limit: 20 } });
  if (listProjectsError) throw new Error("Failed to list projects");

  const existingProject = existingProjects.items?.find(
    (p) => p.name === PROJECT_NAME
  );
  if (existingProject) {
    console.log("Project already exists:", existingProject.id);
    project = existingProject;
  } else {
    const { data: newProject, error } = await createProject({
      client,
      body: { name: PROJECT_NAME },
    });
    if (error) throw new Error("Failed to create project");
    console.log("Created project:", newProject.id);
    project = newProject;
  }

  // --- Apps ---
  const { data: apps, error: listAppsError } = await listApps({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listAppsError || !apps || apps.items.length === 0)
    throw new Error("No apps found");

  let app: App | undefined = apps.items.find((a) => a.type === "test_store");
  let appStoreApp: App | undefined = apps.items.find(
    (a) => a.type === "app_store"
  );
  let playStoreApp: App | undefined = apps.items.find(
    (a) => a.type === "play_store"
  );

  if (!app) throw new Error("No test store app found");
  console.log("Test Store app:", app.id);

  if (!appStoreApp) {
    const { data: newApp, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: {
        name: APP_STORE_APP_NAME,
        type: "app_store",
        app_store: { bundle_id: APP_STORE_BUNDLE_ID },
      },
    });
    if (error) throw new Error("Failed to create App Store app");
    appStoreApp = newApp;
    console.log("Created App Store app:", appStoreApp.id);
  } else {
    console.log("App Store app:", appStoreApp.id);
  }

  if (!playStoreApp) {
    const { data: newApp, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: {
        name: PLAY_STORE_APP_NAME,
        type: "play_store",
        play_store: { package_name: PLAY_STORE_PACKAGE_NAME },
      },
    });
    if (error) throw new Error("Failed to create Play Store app");
    playStoreApp = newApp;
    console.log("Created Play Store app:", playStoreApp.id);
  } else {
    console.log("Play Store app:", playStoreApp.id);
  }

  // --- Products ---
  const { data: existingProducts, error: listProductsError } = await listProducts({
    client,
    path: { project_id: project.id },
    query: { limit: 100 },
  });
  if (listProductsError) throw new Error("Failed to list products");

  const ensureProduct = async (
    targetApp: App,
    label: string,
    storeId: string,
    isTestStore: boolean,
    tier: DonationTier
  ): Promise<Product> => {
    const existing = existingProducts.items?.find(
      (p) => p.store_identifier === storeId && p.app_id === targetApp.id
    );
    if (existing) {
      console.log(`${label} product already exists (${tier.id}):`, existing.id);
      return existing;
    }
    const body: CreateProductData["body"] = {
      store_identifier: storeId,
      app_id: targetApp.id,
      type: "subscription",
      display_name: tier.displayName,
    };
    if (isTestStore) {
      (body as any).subscription = { duration: tier.duration };
      (body as any).title = tier.title;
    }
    const { data: created, error } = await createProduct({
      client,
      path: { project_id: project.id },
      body,
    });
    if (error) throw new Error(`Failed to create ${label} product (${tier.id})`);
    console.log(`Created ${label} product (${tier.id}):`, created.id);
    return created;
  };

  // --- Entitlement ---
  const { data: existingEntitlements, error: listEntitlementsError } =
    await listEntitlements({
      client,
      path: { project_id: project.id },
      query: { limit: 20 },
    });
  if (listEntitlementsError) throw new Error("Failed to list entitlements");

  let entitlement: Entitlement;
  const existingEntitlement = existingEntitlements.items?.find(
    (e) => e.lookup_key === ENTITLEMENT_IDENTIFIER
  );
  if (existingEntitlement) {
    console.log("Entitlement already exists:", existingEntitlement.id);
    entitlement = existingEntitlement;
  } else {
    const { data: newEntitlement, error } = await createEntitlement({
      client,
      path: { project_id: project.id },
      body: {
        lookup_key: ENTITLEMENT_IDENTIFIER,
        display_name: ENTITLEMENT_DISPLAY_NAME,
      },
    });
    if (error) throw new Error("Failed to create entitlement");
    console.log("Created entitlement:", newEntitlement.id);
    entitlement = newEntitlement;
  }

  // --- Offering ---
  const { data: existingOfferings, error: listOfferingsError } =
    await listOfferings({
      client,
      path: { project_id: project.id },
      query: { limit: 20 },
    });
  if (listOfferingsError) throw new Error("Failed to list offerings");

  let offering: Offering;
  const existingOffering = existingOfferings.items?.find(
    (o) => o.lookup_key === OFFERING_IDENTIFIER
  );
  if (existingOffering) {
    console.log("Offering already exists:", existingOffering.id);
    offering = existingOffering;
  } else {
    const { data: newOffering, error } = await createOffering({
      client,
      path: { project_id: project.id },
      body: {
        lookup_key: OFFERING_IDENTIFIER,
        display_name: OFFERING_DISPLAY_NAME,
      },
    });
    if (error) throw new Error("Failed to create offering");
    console.log("Created offering:", newOffering.id);
    offering = newOffering;
  }

  if (!offering.is_current) {
    const { error } = await updateOffering({
      client,
      path: { project_id: project.id, offering_id: offering.id },
      body: { is_current: true },
    });
    if (error) throw new Error("Failed to set offering as current");
    console.log("Set offering as current");
  }

  // --- Per-tier: products, packages, prices ---
  const { data: existingPackages, error: listPackagesError } = await listPackages({
    client,
    path: { project_id: project.id, offering_id: offering.id },
    query: { limit: 20 },
  });
  if (listPackagesError) throw new Error("Failed to list packages");

  const allProductIds: string[] = [];

  for (const tier of DONATION_TIERS) {
    console.log(`\n--- Processing tier: ${tier.displayName} ---`);

    const testProduct = await ensureProduct(app, "Test Store", tier.id, true, tier);
    const iosProduct = await ensureProduct(appStoreApp, "App Store", tier.id, false, tier);
    const androidProduct = await ensureProduct(playStoreApp, "Play Store", tier.playStoreId, false, tier);

    // Add test store prices
    const { error: priceError } = await client.post<TestStorePricesResponse>({
      url: "/projects/{project_id}/products/{product_id}/test_store_prices",
      path: { project_id: project.id, product_id: testProduct.id },
      body: { prices: [{ amount_micros: tier.amountMicros, currency: "USD" }] },
    });
    if (priceError) {
      if (typeof priceError === "object" && "type" in priceError && priceError["type"] === "resource_already_exists") {
        console.log("Test store prices already exist for", tier.id);
      } else {
        console.warn("Failed to add test store prices for", tier.id, priceError);
      }
    } else {
      console.log("Added test store prices for", tier.id);
    }

    // Attach all products to entitlement
    allProductIds.push(testProduct.id, iosProduct.id, androidProduct.id);

    // Package
    let pkg: Package | undefined = existingPackages.items?.find(
      (p) => p.lookup_key === tier.packageId
    );
    if (!pkg) {
      const { data: newPackage, error } = await createPackages({
        client,
        path: { project_id: project.id, offering_id: offering.id },
        body: {
          lookup_key: tier.packageId,
          display_name: tier.packageDisplayName,
        },
      });
      if (error) {
        console.warn("Failed to create package for", tier.id, error);
        continue;
      }
      console.log("Created package for", tier.id, ":", newPackage.id);
      pkg = newPackage;
    } else {
      console.log("Package already exists for", tier.id, ":", pkg.id);
    }

    const { error: attachPackageError } = await attachProductsToPackage({
      client,
      path: { project_id: project.id, package_id: pkg.id },
      body: {
        products: [
          { product_id: testProduct.id, eligibility_criteria: "all" },
          { product_id: iosProduct.id, eligibility_criteria: "all" },
          { product_id: androidProduct.id, eligibility_criteria: "all" },
        ],
      },
    });
    if (attachPackageError) {
      if (attachPackageError.type === "unprocessable_entity_error") {
        console.log("Package products already attached for", tier.id);
      } else {
        console.warn("Failed to attach products to package for", tier.id, attachPackageError);
      }
    } else {
      console.log("Attached products to package for", tier.id);
    }
  }

  // Attach all products to entitlement
  const { error: attachEntitlementError } = await attachProductsToEntitlement({
    client,
    path: { project_id: project.id, entitlement_id: entitlement.id },
    body: { product_ids: allProductIds },
  });
  if (attachEntitlementError) {
    if (attachEntitlementError.type === "unprocessable_entity_error") {
      console.log("Products already attached to entitlement");
    } else {
      throw new Error("Failed to attach products to entitlement");
    }
  } else {
    console.log("Attached all products to entitlement");
  }

  // --- API Keys ---
  const { data: testKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: app.id } });
  const { data: iosKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: appStoreApp.id } });
  const { data: androidKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: playStoreApp.id } });

  console.log("\n====================");
  console.log("Glo-CALCULATO RevenueCat setup complete!");
  console.log("Project ID:", project.id);
  console.log("Test Store App ID:", app.id);
  console.log("App Store App ID:", appStoreApp.id);
  console.log("Play Store App ID:", playStoreApp.id);
  console.log("Entitlement Identifier:", ENTITLEMENT_IDENTIFIER);
  console.log("Public API Keys - Test Store:", testKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("Public API Keys - App Store:", iosKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("Public API Keys - Play Store:", androidKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("REVENUECAT_PROJECT_ID:", project.id);
  console.log("REVENUECAT_TEST_STORE_APP_ID:", app.id);
  console.log("REVENUECAT_APPLE_APP_STORE_APP_ID:", appStoreApp.id);
  console.log("REVENUECAT_GOOGLE_PLAY_STORE_APP_ID:", playStoreApp.id);
  console.log("====================\n");
}

seedRevenueCat().catch(console.error);
