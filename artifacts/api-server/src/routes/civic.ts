import { Router, type IRouter } from "express";
import { GetCivicLocationsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/civic", (_req, res) => {
  const data = GetCivicLocationsResponse.parse([
    {
      id: "garden-1",
      type: "garden",
      name: "Whiteaker Community Garden",
      lat: 44.0608,
      lng: -123.1174,
      desc: "Community growing space, neighborhood stewardship, and local food resilience."
    },
    {
      id: "garden-2",
      type: "garden",
      name: "Amazon Community Garden",
      lat: 44.0325,
      lng: -123.0958,
      desc: "Shared cultivation space and ecological community resource."
    },
    {
      id: "garden-3",
      type: "garden",
      name: "Food For Lane County Garden",
      lat: 44.0471,
      lng: -123.0742,
      desc: "Addressing food insecurity through community cultivation."
    },
    {
      id: "vote-1",
      type: "vote",
      name: "Eugene City Hall",
      lat: 44.0521,
      lng: -123.0868,
      desc: "Primary civic voting location and government services."
    },
    {
      id: "vote-2",
      type: "vote",
      name: "Bethel School District Offices",
      lat: 44.0718,
      lng: -123.1289,
      desc: "Accessible community voting and civic engagement space."
    },
    {
      id: "vote-3",
      type: "vote",
      name: "LCC Main Campus",
      lat: 44.0415,
      lng: -123.0293,
      desc: "Educational and civic participation hub."
    },
    {
      id: "garden-4",
      type: "garden",
      name: "Willamette People's Food Co-op Garden",
      lat: 44.0563,
      lng: -123.1023,
      desc: "Cooperative growing for local food sovereignty."
    },
    {
      id: "vote-4",
      type: "vote",
      name: "Sheldon Community Center",
      lat: 44.0634,
      lng: -123.0482,
      desc: "Neighborhood civic meeting and voting site."
    }
  ]);
  res.json(data);
});

export default router;
