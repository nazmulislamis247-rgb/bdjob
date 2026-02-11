import { Router } from "express";
import { authRouter } from "./auth/auth.routes";

const placeholderRouter = (name: string) => {
  const router = Router();
  router.get("/", (_req, res) => res.json({ module: name, status: "ok" }));
  return router;
};

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/admin", placeholderRouter("admin"));
apiRouter.use("/packages", placeholderRouter("packages"));
apiRouter.use("/deposits", placeholderRouter("deposits"));
apiRouter.use("/withdrawals", placeholderRouter("withdrawals"));
apiRouter.use("/investments", placeholderRouter("investments"));
apiRouter.use("/check-in", placeholderRouter("daily-check-in"));
apiRouter.use("/spin", placeholderRouter("spin"));
apiRouter.use("/tasks", placeholderRouter("tasks"));
apiRouter.use("/referrals", placeholderRouter("referrals"));
apiRouter.use("/dashboard", placeholderRouter("dashboard"));
