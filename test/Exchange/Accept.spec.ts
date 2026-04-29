import { AcceptExchange } from "../../src/Exchanges/applications/AcceptExchange";
import { EnigmaTradingServices } from "../../src/Http/services/providers/enigma/EnigmaTradingServices";
import { ExchangeRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";

describe("Accept Exchange", () => {
  it("Accept the exchange", async () => {
    const exchangeId = "63128428-46dd-415d-b471-34e065a4da5c";
    try {
      await new AcceptExchange(
        EnigmaTradingServices.instance(),
        ExchangeRepository.instance(),
      ).run(exchangeId);
      //console.log("exchange", response);
    } catch (e) {
      console.log(e);
    }
  });
});
