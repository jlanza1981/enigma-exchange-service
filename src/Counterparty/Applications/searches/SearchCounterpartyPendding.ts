import { IBankingService } from "../../../Banking/domain/interfaces/BankingService.interface";
import { ICounterpartyRepository } from "../../domain/interfaces/CounterpartyRepository.interface";
import { CounterpartyStatus } from "../../domain/enums/CounterpartyStatus.enum";
import { logger } from "../../../app";

export class SearchCounterpartyPendding {
  constructor(
    private readonly layer2Service: IBankingService,
    private readonly counterpartyRepository: ICounterpartyRepository,
  ) {}

  async run() {
    const pendingCounterparties =
      await this.counterpartyRepository.getPending();

    logger.info("--> pendingCounterparties", pendingCounterparties);

    let totalActivated = 0;
    let totalRejected = 0;
    if (pendingCounterparties.length === 0) {
      return;
    }

    for (const counterparty of pendingCounterparties) {
      const counterpartyInLayer2 = await this.layer2Service.getCounterpartyById(
        counterparty.getCounterpartyId(),
      );

      logger.info("-- counterpartyInLayer2", counterpartyInLayer2);

      if (counterpartyInLayer2.status === CounterpartyStatus.ACTIVE) {
        counterparty.setStatus(CounterpartyStatus.ACTIVE);
        await this.counterpartyRepository.upsert(counterparty);

        logger.info(
          `Counterparty ${counterparty.getName()} has been activated`,
        );

        totalActivated++;
      }

      if (counterpartyInLayer2.status === "REJECTED") {
        counterparty.setStatus(CounterpartyStatus.REJECTED);
        await this.counterpartyRepository.upsert(counterparty);
        logger.info(`Counterparty ${counterparty.getName()} has been rejected`);
        totalRejected++;
      }
    }
    logger.info(
      "End of process " +
        JSON.stringify({
          totalActivated,
          totalRejected,
        }),
    );
  }
}
