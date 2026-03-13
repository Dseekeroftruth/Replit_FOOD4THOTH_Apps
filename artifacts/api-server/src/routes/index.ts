import { Router, type IRouter } from "express";
import healthRouter from "./health";
import civicRouter from "./civic";
import storyRouter from "./story";
import signalsRouter from "./signals";

const router: IRouter = Router();

router.use(healthRouter);
router.use(civicRouter);
router.use(storyRouter);
router.use(signalsRouter);

export default router;
