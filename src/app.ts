import { CustomLogger } from "./Shared/infrastructure/CustomLogger";
import { HttpServer } from "./Shared/infrastructure/server";
import "./events";
import notificationRoute from "./Http/routers/Notification";
import counterpartyRoute from "./Http/routers/Counterparty";
import instrumentRoute from "./Http/routers/Instrument";
import accountRoute from "./Http/routers/Account";
import clientRoute from "./Http/routers/Client";
import exchangeRoute from "./Http/routers/Exchange";
import scheduled from "./Exchanges/helpers/Schedule";
import providersRoute from "./Http/routers/Providers";
import { configEnv } from "./configEnv";
export const logger = new CustomLogger();

configEnv().then(() => {
  const server = HttpServer.instance();
  scheduled();
  server.addRoute("/api/v1/account/", accountRoute);
  server.addRoute("/api/v1/client/", clientRoute);
  server.addRoute("/api/v1/provider/", providersRoute);
  server.addRoute("/api/v1/instrument/", instrumentRoute);
  server.addRoute("/api/v1/exchange/", exchangeRoute);
  server.addRoute("/api/v1/notifications/", notificationRoute);
  server.addRoute("/api/v1/counterparty/", counterpartyRoute);
  server.addRoute("/api/v1/withdrawals/", accountRoute);

  server.start(8080);
});
