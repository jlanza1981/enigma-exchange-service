import { ExchangeRepository } from "../infrastructure/persistence/ExchangeRepository";
import { SearchCounterpartyPendding } from "../../Counterparty/Applications/searches/SearchCounterpartyPendding";
import { Leyer2IntegrationServiceFiat } from "../../Http/services/providers/leyer2/Leyer2IntegrationServiceFiat";
import { CounterpartyRepository } from "../../Counterparty";
import { SendPaymentErrorNotifications } from "../applications/SendPaymentErrorNotifications";
import { ClientRepository } from "../../Clients/infrastructure/persistence/ClientRepository";
import { SNSMessage } from "../../Shared";
import { CancelExchange } from "../applications/CancelExchange";

var cron = require("node-cron");

export default () => {
  cron.schedule(
    "*!/7 * * * * *",
    async () => {
      await new CancelExchange(ExchangeRepository.instance()).run();
    },
    {
      schedule: true,
      timezone: "America/New_York",
    },
  );
  cron.schedule(
    "*/10 * * * *",
    async () => {
      await new SearchCounterpartyPendding(
        Leyer2IntegrationServiceFiat.instance(),
        CounterpartyRepository.instance(),
      ).run();
    },
    {
      schedule: true,
      timezone: "America/New_York",
    },
  );
  cron.schedule(
    "*/15 * * * *",
    async () => {
      await new SendPaymentErrorNotifications(
        ExchangeRepository.instance(),
        ClientRepository.instance(),
        SNSMessage.instance(),
      ).run();
    },
    {
      schedule: true,
      timezone: "America/New_York",
    },
  );
};
