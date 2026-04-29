import { createProviders } from "../../src/Providers/applications/CreateProviders";
import { ProvidersRepository } from "../../src/Providers/infrastructure/persistence/ProvidersRepository";
import { ProviderTypes } from "../../src/Providers/domain/types/ProviderTypes.enum";

describe("Provider", () => {
  it("Create", async () => {
    try {
      await new createProviders(ProvidersRepository.instance()).run(
        "CANALBANK",
        ProviderTypes.BANKING,
      );
      //console.log("exchange", response);
    } catch (e) {
      console.log(e);
    }
  });
});
