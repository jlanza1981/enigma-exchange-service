import { DomainException } from "./DomainException";
import { logger } from "../../../app";

export class RequestException extends DomainException {
  constructor(code: string, message: string, data?: []) {
    super();

    logger.info(
      `[REQUEST_EXECEPTION] ${code} - ${message} ${JSON.stringify(data)}`,
    );

    this.name = code;
    this.message = message;
    this.data = data ?? null;
  }
}
