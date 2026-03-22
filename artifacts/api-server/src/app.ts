import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import router from "./routes";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the I Ching marketing landing page (before API router so it isn't swallowed)
const LANDING_PAGE = path.resolve(__dirname, "../../iching-photo/server/templates/landing-page.html");

app.get(["/marketing", "/api/marketing"], (_req: Request, res: Response) => {
  try {
    let html = fs.readFileSync(LANDING_PAGE, "utf-8");
    html = html
      .replace(/EXPS_URL_PLACEHOLDER/g, "food4thoth.com")
      .replace(/APP_NAME_PLACEHOLDER/g, "Food4Thoth I Ching Oracle");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  } catch (err) {
    res.status(500).send("Marketing page not found.");
  }
});

app.use("/api", router);

export default app;
