import { getUncachableRevenueCatClient } from "./revenueCatClient.js";
import { listPackages, getProductsFromPackage } from "replit-revenuecat-v2";

const PROJECT_ID = process.env.REVENUECAT_PROJECT_ID!;
const OFFERING_ID = "ofrngc07f1c712d";

async function check() {
  const client = await getUncachableRevenueCatClient();

  const { data: packages } = await listPackages({
    client, path: { project_id: PROJECT_ID, offering_id: OFFERING_ID }, query: { limit: 20 },
  });

  for (const pkg of (packages?.items ?? []).slice(0, 3)) {
    const { data: pkgProducts, error } = await getProductsFromPackage({
      client,
      path: { project_id: PROJECT_ID, package_id: pkg.id },
      query: { limit: 20 },
    });
    if (error) { console.log(`${pkg.lookup_key}: ERROR`, JSON.stringify(error)); continue; }
    console.log(`${pkg.lookup_key}: ${JSON.stringify(pkgProducts?.items?.[0], null, 2)}`);
  }
}

check().catch(console.error);
