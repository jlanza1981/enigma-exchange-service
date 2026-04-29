import { CreateInstrument } from "../../src/Instrument/applications/CreateInstrument";
import { InstrumentRepository } from "../../src/Instrument/infrastructure/persistence/InstrumentRepository";
import * as process from "node:process";

describe("Instruments", () => {
  it("Create", async () => {
    const payload = {
      instrument: "LTC-USD",
      liquidityProviderId: "88914c52-1758-460a-b31c-206fafe66f52",
      paymentInstructions: process.env.PINTTOSOFT_ACCOUNT,
    };
    try {
      await new CreateInstrument(InstrumentRepository.instance()).run(payload);
      //console.log("exchange", response);
    } catch (e) {
      console.log(e);
    }
  });
});
