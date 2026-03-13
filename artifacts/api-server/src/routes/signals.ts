import { Router, type IRouter } from "express";
import { GetSignalsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/signals", (_req, res) => {
  const data = GetSignalsResponse.parse([
    {
      id: crypto.randomUUID(),
      label: "Portal Voltage",
      value: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    },
    {
      id: crypto.randomUUID(),
      label: "Narrative Flux",
      value: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    },
    {
      id: crypto.randomUUID(),
      label: "Civic Resonance",
      value: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    },
    {
      id: crypto.randomUUID(),
      label: "Signal Depth",
      value: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    },
    {
      id: crypto.randomUUID(),
      label: "Weird Index",
      value: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    }
  ]);
  res.json(data);
});

export default router;
