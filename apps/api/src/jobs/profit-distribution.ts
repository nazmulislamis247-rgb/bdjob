import cron from "node-cron";
import { prisma } from "../lib/prisma";

/**
 * Runs daily at 00:05 server time.
 * Logic:
 * 1. Select active investments where nextProfitAt <= now.
 * 2. Compute daily return: principal * dailyPercent / 100.
 * 3. Insert transaction + increment user balance.
 * 4. Move nextProfitAt by 1 day.
 * 5. Mark completed once duration reached.
 */
export const startProfitDistributionJob = () => {
  cron.schedule("5 0 * * *", async () => {
    const now = new Date();
    const activeInvestments = await prisma.investment.findMany({
      where: {
        status: "ACTIVE",
        nextProfitAt: { lte: now }
      },
      include: { package: true }
    });

    for (const investment of activeInvestments) {
      const dailyProfit = (investment.amount * investment.package.dailyProfitPercent) / 100;

      await prisma.$transaction([
        prisma.wallet.update({
          where: { userId: investment.userId },
          data: { balance: { increment: dailyProfit }, totalProfit: { increment: dailyProfit } }
        }),
        prisma.transaction.create({
          data: {
            userId: investment.userId,
            type: "PROFIT",
            amount: dailyProfit,
            status: "COMPLETED",
            meta: { investmentId: investment.id }
          }
        }),
        prisma.investment.update({
          where: { id: investment.id },
          data: {
            earned: { increment: dailyProfit },
            distributedDays: { increment: 1 },
            nextProfitAt: new Date(now.getTime() + 24 * 60 * 60 * 1000)
          }
        })
      ]);
    }
  });
};
