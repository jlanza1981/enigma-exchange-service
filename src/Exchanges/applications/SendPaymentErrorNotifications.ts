import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { IClientRepository } from "../../Clients/domain/interfaces/ClientRepository.interface";
import { FindByClientId } from "../../Clients/applications/FindByClientId";
import { MessageBus } from "../../Shared/domain/interfaces/MessageBus";
import { logger } from "../../app";
import { QueueTopic } from "../domain/enums/QueueTopic.enum";

export class SendPaymentErrorNotifications {
  constructor(
    private readonly exchangeRepository: IExchangeRepository,
    private readonly clientRepository: IClientRepository,
    private readonly eventsMessage: MessageBus,
  ) {}

  async run() {
    const exchanges = await this.exchangeRepository.findExchangeByStatus(
      ExchangeStatus.PAYMENT_ERROR_NOTIFICATION,
    );
    logger.info(
      "exchange con estatus PAYMENT_ERROR_NOTIFICATION: " +
        JSON.stringify(exchanges),
    );
    for (let exchange of exchanges) {
      const client = await new FindByClientId(this.clientRepository).run(
        exchange.getClientId(),
      );
      await this.eventsMessage.transmissionMessage(
        JSON.stringify({
          urlServerWebHook: client.getServerWebHook(),
          amount: exchange.getdestinationDetailsExchange().amountCredit,
          exchangeId: exchange.getExchangeId(),
          tenantName: "noba",
        }),
        QueueTopic.TOPIC_NOTIFICATION_DEPOSIT,
      );
    }
  }
}
