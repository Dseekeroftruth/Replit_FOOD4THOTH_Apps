import express, { type Express } from "express";
import cors from "cors";
import path from "path";
import router from "./routes";

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/download/marketing-page", (_req, res) => {
  const filePath = path.resolve(process.cwd(), "../../glo-calculato-marketing-page.html");
  res.download(filePath, "glo-calculato-marketing-page.html");
});

app.use("/api", router);

export default app;
