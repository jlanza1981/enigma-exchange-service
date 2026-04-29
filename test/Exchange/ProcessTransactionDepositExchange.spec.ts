import { AccountRepository } from "../../src/Account/infrastruture/persistence/AccountRepository";
import { SNSMessage } from "../../src/Shared";
import { ProcessTransactionDepositExchange } from "../../src/Exchanges/applications/ProcessTransactionDepositExchange";
import { ExchangeRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";
import { ClientRepository } from "../../src/Clients/infrastructure/persistence/ClientRepository";
import { TransactionRepository } from "../../src/Transaction/infrastructure/TransactionRepository";

describe("processTransactionDepositExchange", () => {
  it("processTransactionDepositExchange", async () => {
    const payload = {
      amount: 201.75,
      accountId: "DEPOSIT-ENIGMA",
      ClientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
    };
    try {
      const response = await new ProcessTransactionDepositExchange(
        ExchangeRepository.instance(),
        AccountRepository.instance(),
        ClientRepository.instance(),
        SNSMessage.instance(),
        TransactionRepository.instance(),
      ).run(payload);
      console.log("processTransactionDepositExchange", response);
    } catch (e) {
      console.log(e);
    }
  });
});
