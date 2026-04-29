import { ExceptionResponse, HttpStatus } from "../../../Shared";
import { logger } from "../../../app";
import { CreateAccount } from "../../../Account/applications/CreateAccount";
import { AccountRepository } from "../../../Account/infrastruture/persistence/AccountRepository";
import { AccountType } from "../../../Account/domain/types/Account.type";

export class AccountController {
  static async create(account: AccountType, answer: any) {
    try {
      await new CreateAccount(AccountRepository.instance()).run(account);

      answer
        .status(HttpStatus.OK)
        .send({ message: "successfully registered account" });
    } catch (e) {
      logger.error(`create account error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }
}
