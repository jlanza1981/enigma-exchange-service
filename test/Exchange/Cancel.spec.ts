import { CancelExchange } from "../../src/Exchanges/applications/CancelExchange";
import { ExchangeRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";

describe("Cancel Exchange", () => {
  it("cancel exchange", async () => {
    try {
      await new CancelExchange(ExchangeRepository.instance()).run();
      // console.log("response", response);
    } catch (e) {
      console.log(e);
    }
  });
});
