import { Router, type IRouter } from "express";
import { GetStoryNodesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/story", (_req, res) => {
  const data = GetStoryNodesResponse.parse([
    {
      id: "start",
      text: "You enter the portal operating system. Which subsystem do you awaken?",
      choices: [
        { label: "Map", next: "map" },
        { label: "Signal", next: "signal" },
        { label: "Story", next: "story" }
      ]
    },
    {
      id: "map",
      text: "The civic layer glows. Geography becomes relation. You see the connections between places and people.",
      choices: [{ label: "Return", next: "start" }]
    },
    {
      id: "signal",
      text: "The browser becomes instrument. Rhythm becomes interface. The canvas breathes with your touch.",
      choices: [{ label: "Return", next: "start" }]
    },
    {
      id: "story",
      text: "Choice is architecture. Architecture is worldview. You shape the narrative from here.",
      choices: [{ label: "Return", next: "start" }]
    }
  ]);
  res.json(data);
});

export default router;
