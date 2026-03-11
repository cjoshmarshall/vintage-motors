import { router } from "./init";
import { tariffRouter } from "./routers/tariff";
import { userRouter } from "./routers/user";
import { commentsRouter } from "./routers/comments";
import { ordersRouter } from "./routers/orders";

export const appRouter = router({
  tariff: tariffRouter,
  user: userRouter,
  comments: commentsRouter,
  orders: ordersRouter,
});

export type AppRouter = typeof appRouter;
