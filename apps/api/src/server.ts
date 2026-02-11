import { env } from "./config/env";
import { startProfitDistributionJob } from "./jobs/profit-distribution";
import { app } from "./app";

app.listen(env.PORT, () => {
  startProfitDistributionJob();
  // eslint-disable-next-line no-console
  console.log(`API running on port ${env.PORT}`);
});
