import cookieParser from "cookie-parser";
import cors from "cors";
import csrf from "csurf";
import type { Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

export const applySecurity = (app: Express) => {
  app.use(helmet());
  app.use(
    cors({
      origin: ["http://localhost:3000"],
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      credentials: true
    })
  );
  app.use(cookieParser());
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
  app.use(csrf({ cookie: { httpOnly: true, sameSite: "lax", secure: false } }));
};
