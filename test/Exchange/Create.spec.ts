import { CreateExchange } from "../../src/Exchanges/applications/CreateExchange";
import { OperationType } from "../../src/Exchanges/domain/enums/OperationType.enum";
import { EnigmaTradingServices } from "../../src/Http/services/providers/enigma/EnigmaTradingServices";
import { ExchangeRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";
import { InstrumentRepository } from "../../src/Instrument/infrastructure/persistence/InstrumentRepository";
import { ClientRepository } from "../../src/Clients/infrastructure/persistence/ClientRepository";

describe("Create Exchange", () => {
  it("should return data of the exchange", async () => {
    /*const payload = {
                                                                                                                                                                                                                                                                                                                                          clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
                                                                                                                                                                                                                                                                                                                                          side: operationType.BUY,
                                                                                                                                                                                                                                                                                                                                          quantity: 100,
                                                                                                                                                                                                                                                                                                                                          instrument: "ETH-USD",
                                                                                                                                                                                                                                                                                                                                          sourceAssetCode: "USD",
                                                                                                                                                                                                                                                                                                                                        };*/
    const payload = {
      clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
      side: OperationType.SELL,
      quantity: 0.001,
      instrument: "BTC-USD",
      sourceAssetCode: "BTC",
    };
    try {
      await new CreateExchange(
        EnigmaTradingServices.instance(),
        ExchangeRepository.instance(),
        InstrumentRepository.instance(),
        ClientRepository.instance(),
      ).run(payload);
      // console.log("response", response);
    } catch (e) {
      console.log(e);
    }
  });
});
