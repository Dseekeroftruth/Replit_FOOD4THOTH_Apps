import { getUncachableRevenueCatClient } from "./revenueCatClient";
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

const PROJECT_NAME = "Arp Synth Sequencer";

const APP_STORE_APP_NAME = "Arp Synth Sequencer iOS";
const APP_STORE_BUNDLE_ID = "com.food4thoth.arpsynth";
const PLAY_STORE_APP_NAME = "Arp Synth Sequencer Android";
const PLAY_STORE_PACKAGE_NAME = "com.food4thoth.arpsynth";

const ENTITLEMENT_IDENTIFIER = "donor";
const ENTITLEMENT_DISPLAY_NAME = "Donor";

const OFFERING_IDENTIFIER = "donations";
const OFFERING_DISPLAY_NAME = "Donations";

const DONATION_TIERS = [
  {
    id: "donation_coffee",
    displayName: "1 Good Coffee",
    packageId: "donation_coffee_pkg",
    packageDisplayName: "Coffee Donation",
    priceUsd: 4_990_000,
    duration: "P1M" as const,
  },
  {
    id: "donation_lunch",
    displayName: "1 Good Lunch",
    packageId: "donation_lunch_pkg",
    packageDisplayName: "Lunch Donation",
    priceUsd: 14_990_000,
    duration: "P1M" as const,
  },
  {
    id: "donation_dog_toy",
    displayName: "1 Toy for my Dog",
    packageId: "donation_dog_toy_pkg",
    packageDisplayName: "Dog Toy Donation",
    priceUsd: 19_990_000,
    duration: "P1M" as const,
  },
  {
    id: "donation_family_meal",
    displayName: "1 Healthy Family Meal",
    packageId: "donation_family_meal_pkg",
    packageDisplayName: "Family Meal Donation",
    priceUsd: 49_990_000,
    duration: "P1M" as const,
  },
  {
    id: "donation_musical_toy",
    displayName: "1 Musical Toy",
    packageId: "donation_musical_toy_pkg",
    packageDisplayName: "Musical Toy Donation",
    priceUsd: 59_990_000,
    duration: "P1M" as const,
  },
  {
    id: "donation_real_value",
    displayName: "I Understand the Real App Value",
    packageId: "donation_real_value_pkg",
    packageDisplayName: "Full Value Donation",
    priceUsd: 99_990_000,
    duration: "P1M" as const,
  },
];

type TestStorePricesResponse = {
  object: string;
  prices: { amount_micros: number; currency: string }[];
};

async function seedRevenueCat() {
  const client = await getUncachableRevenueCatClient();

  // ── Project ──────────────────────────────────────────────
  let project: Project;
  const { data: existingProjects, error: listProjectsError } = await listProjects({
    client,
    query: { limit: 20 },
  });
  if (listProjectsError) throw new Error("Failed to list projects");

  const existingProject = existingProjects.items?.find((p) => p.name === PROJECT_NAME);
  if (existingProject) {
    console.log("Project already exists:", existingProject.id);
    project = existingProject;
  } else {
    const { data: newProject, error } = await createProject({ client, body: { name: PROJECT_NAME } });
    if (error) throw new Error("Failed to create project");
    console.log("Created project:", newProject.id);
    project = newProject;
  }

  // ── Apps ─────────────────────────────────────────────────
  const { data: apps, error: listAppsError } = await listApps({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listAppsError || !apps || apps.items.length === 0) throw new Error("No apps found");

  let testApp: App | undefined = apps.items.find((a) => a.type === "test_store");
  let appStoreApp: App | undefined = apps.items.find((a) => a.type === "app_store");
  let playStoreApp: App | undefined = apps.items.find((a) => a.type === "play_store");

  if (!testApp) throw new Error("No test store app found");
  console.log("Test store app:", testApp.id);

  if (!appStoreApp) {
    const { data, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: { name: APP_STORE_APP_NAME, type: "app_store", app_store: { bundle_id: APP_STORE_BUNDLE_ID } },
    });
    if (error) throw new Error("Failed to create App Store app");
    appStoreApp = data;
    console.log("Created App Store app:", appStoreApp.id);
  } else {
    console.log("App Store app:", appStoreApp.id);
  }

  if (!playStoreApp) {
    const { data, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: { name: PLAY_STORE_APP_NAME, type: "play_store", play_store: { package_name: PLAY_STORE_PACKAGE_NAME } },
    });
    if (error) throw new Error("Failed to create Play Store app");
    playStoreApp = data;
    console.log("Created Play Store app:", playStoreApp.id);
  } else {
    console.log("Play Store app:", playStoreApp.id);
  }

  // ── Products ──────────────────────────────────────────────
  const { data: existingProducts, error: listProductsError } = await listProducts({
    client,
    path: { project_id: project.id },
    query: { limit: 100 },
  });
  if (listProductsError) throw new Error("Failed to list products");

  const ensureProduct = async (targetApp: App, identifier: string, displayName: string, isTest: boolean, duration: "P1M"): Promise<Product> => {
    const existing = existingProducts.items?.find((p) => p.store_identifier === identifier && p.app_id === targetApp.id);
    if (existing) {
      console.log(`  Product '${identifier}' already exists:`, existing.id);
      return existing;
    }
    const body: CreateProductData["body"] = {
      store_identifier: identifier,
      app_id: targetApp.id,
      type: "subscription",
      display_name: displayName,
    };
    if (isTest) {
      body.subscription = { duration };
      body.title = displayName;
    }
    const { data: created, error } = await createProduct({ client, path: { project_id: project.id }, body });
    if (error) throw new Error(`Failed to create product '${identifier}'`);
    console.log(`  Created product '${identifier}':`, created.id);
    return created;
  };

  // Maps tier id -> { test, appStore, playStore }
  const productMap: Record<string, { test: Product; appStore: Product; playStore: Product }> = {};

  for (const tier of DONATION_TIERS) {
    console.log(`\nSetting up products for tier: ${tier.displayName}`);
    const testProd = await ensureProduct(testApp, tier.id, tier.displayName, true, tier.duration);
    const appStoreProd = await ensureProduct(appStoreApp, tier.id, tier.displayName, false, tier.duration);
    const playStoreProd = await ensureProduct(playStoreApp, `${tier.id}:monthly`, tier.displayName, false, tier.duration);
    productMap[tier.id] = { test: testProd, appStore: appStoreProd, playStore: playStoreProd };

    // Add test store prices
    const { error: priceError } = await client.post<TestStorePricesResponse>({
      url: "/projects/{project_id}/products/{product_id}/test_store_prices",
      path: { project_id: project.id, product_id: testProd.id },
      body: { prices: [{ amount_micros: tier.priceUsd, currency: "USD" }] },
    });
    if (priceError) {
      if (priceError && typeof priceError === "object" && "type" in priceError && priceError["type"] === "resource_already_exists") {
        console.log("  Test store prices already exist");
      } else {
        console.warn("  Warning: Failed to set test store prices:", priceError);
      }
    } else {
      console.log(`  Set test store price: $${tier.priceUsd / 1_000_000}`);
    }
  }

  // ── Entitlement ───────────────────────────────────────────
  let entitlement: Entitlement;
  const { data: existingEntitlements, error: listEntitlementsError } = await listEntitlements({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listEntitlementsError) throw new Error("Failed to list entitlements");

  const existingEntitlement = existingEntitlements.items?.find((e) => e.lookup_key === ENTITLEMENT_IDENTIFIER);
  if (existingEntitlement) {
    console.log("\nEntitlement already exists:", existingEntitlement.id);
    entitlement = existingEntitlement;
  } else {
    const { data: newEntitlement, error } = await createEntitlement({
      client,
      path: { project_id: project.id },
      body: { lookup_key: ENTITLEMENT_IDENTIFIER, display_name: ENTITLEMENT_DISPLAY_NAME },
    });
    if (error) throw new Error("Failed to create entitlement");
    console.log("\nCreated entitlement:", newEntitlement.id);
    entitlement = newEntitlement;
  }

  const allProductIds = Object.values(productMap).flatMap((p) => [p.test.id, p.appStore.id, p.playStore.id]);
  const { error: attachEntitlementError } = await attachProductsToEntitlement({
    client,
    path: { project_id: project.id, entitlement_id: entitlement.id },
    body: { product_ids: allProductIds },
  });
  if (attachEntitlementError && attachEntitlementError.type !== "unprocessable_entity_error") {
    throw new Error("Failed to attach products to entitlement");
  }
  console.log("Attached all products to entitlement");

  // ── Offering ──────────────────────────────────────────────
  let offering: Offering;
  const { data: existingOfferings, error: listOfferingsError } = await listOfferings({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listOfferingsError) throw new Error("Failed to list offerings");

  const existingOffering = existingOfferings.items?.find((o) => o.lookup_key === OFFERING_IDENTIFIER);
  if (existingOffering) {
    console.log("\nOffering already exists:", existingOffering.id);
    offering = existingOffering;
  } else {
    const { data: newOffering, error } = await createOffering({
      client,
      path: { project_id: project.id },
      body: { lookup_key: OFFERING_IDENTIFIER, display_name: OFFERING_DISPLAY_NAME },
    });
    if (error) throw new Error("Failed to create offering");
    console.log("\nCreated offering:", newOffering.id);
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

  // ── Packages ──────────────────────────────────────────────
  const { data: existingPackages, error: listPackagesError } = await listPackages({
    client,
    path: { project_id: project.id, offering_id: offering.id },
    query: { limit: 30 },
  });
  if (listPackagesError) throw new Error("Failed to list packages");

  for (const tier of DONATION_TIERS) {
    console.log(`\nSetting up package for: ${tier.displayName}`);
    const prods = productMap[tier.id];

    let pkg: Package;
    const existingPkg = existingPackages.items?.find((p) => p.lookup_key === tier.packageId);
    if (existingPkg) {
      console.log("  Package already exists:", existingPkg.id);
      pkg = existingPkg;
    } else {
      const { data: newPkg, error } = await createPackages({
        client,
        path: { project_id: project.id, offering_id: offering.id },
        body: { lookup_key: tier.packageId, display_name: tier.packageDisplayName },
      });
      if (error) throw new Error(`Failed to create package '${tier.packageId}'`);
      console.log("  Created package:", newPkg.id);
      pkg = newPkg;
    }

    const { error: attachPkgError } = await attachProductsToPackage({
      client,
      path: { project_id: project.id, package_id: pkg.id },
      body: {
        products: [
          { product_id: prods.test.id, eligibility_criteria: "all" },
          { product_id: prods.appStore.id, eligibility_criteria: "all" },
          { product_id: prods.playStore.id, eligibility_criteria: "all" },
        ],
      },
    });
    if (attachPkgError && attachPkgError.type !== "unprocessable_entity_error") {
      throw new Error(`Failed to attach products to package '${tier.packageId}'`);
    }
    console.log("  Attached products to package");
  }

  // ── API Keys ──────────────────────────────────────────────
  const { data: testKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: testApp.id } });
  const { data: appStoreKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: appStoreApp.id } });
  const { data: playStoreKeys } = await listAppPublicApiKeys({ client, path: { project_id: project.id, app_id: playStoreApp.id } });

  console.log("\n====================");
  console.log("RevenueCat setup complete!");
  console.log("Project ID:", project.id);
  console.log("Test Store App ID:", testApp.id);
  console.log("App Store App ID:", appStoreApp.id);
  console.log("Play Store App ID:", playStoreApp.id);
  console.log("Entitlement Identifier:", ENTITLEMENT_IDENTIFIER);
  console.log("Public API Keys - Test Store:", testKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("Public API Keys - App Store:", appStoreKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("Public API Keys - Play Store:", playStoreKeys?.items.map((i) => i.key).join(", ") ?? "N/A");
  console.log("====================\n");
}

seedRevenueCat().catch(console.error);
