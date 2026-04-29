import { exchangeMongoRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";
import { UpdateExchangesByStatus } from "../../src/Exchanges/applications/UpdateExchangesByStatus";
import { ExchangeStatus } from "../../src/Exchanges/domain/enums/ExchangeStatus.enum";

describe("Pending Exchange", () => {
  it("return data Pending exchange", async () => {
    await new UpdateExchangesByStatus(exchangeMongoRepository.instance()).run(
      ExchangeStatus.PENDING,
      ExchangeStatus.IN_PROCESSING,
    );
  });
});
