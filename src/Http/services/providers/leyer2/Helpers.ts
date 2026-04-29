import { RequestException } from "../../../../Shared/domain/exceptions/RequestException";

export const LoggerErrorLeyer2 = (
  method: string,
  message: string,
  status: string,
  detail: any,
) => {
  const d = "errors" in detail ? detail.errors[0].description : detail.error;
  const messageDetail = `ERROR: ${method} message: ${message} description: ${d}`;

  console.error(`ERROR: ${messageDetail}`);

  throw new RequestException(status, messageDetail, []);
};
