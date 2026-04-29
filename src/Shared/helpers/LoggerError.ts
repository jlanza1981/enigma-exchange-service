import { RequestException } from "../domain/exceptions/RequestException";
import { logger } from "../../app";

export const LoggerError = (
  method: string,
  message: string,
  status: string,
  detail: any,
) => {
  console.log("detail", detail);

  const messageDetail = `ERROR: ${method} message: ${message}.  description: ${JSON.stringify(detail)}`;
  logger.info(`ERROR: ${messageDetail}`);

  throw new RequestException(status, messageDetail, []);
};
