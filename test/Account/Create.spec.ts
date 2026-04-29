import { CreateAccount } from "../../src/Account/applications/CreateAccount";
import { AccountRepository } from "../../src/Account/infrastruture/persistence/AccountRepository";
import { TypeAccount } from "../../src/Account/domain/enums/TypeAccount.enum";

describe("Account", () => {
  it("Create", async () => {
    const payload = {
      accountId: "DANIELLEE002-BTC-BITCOIN_TESTNET_BTC",
      providerBankId: "ecb8d1cf-4ff8-4cc1-9dd1-bdc08eb060f9",
      assetCode: "BTC",
      accountType: TypeAccount.CRYPTO,
    };

    try {
      await new CreateAccount(AccountRepository.instance()).run(payload);
      //console.log("exchange", response);
    } catch (e) {
      console.log(e);
    }
  });
});
