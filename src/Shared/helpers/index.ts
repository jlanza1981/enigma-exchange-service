import { RequestException } from "../index";
import { DomainException } from "../domain/exceptions/DomainException";
import { logger } from "../../app";
import { ExceptionResponseData } from "../domain/types/ExceptionResponseData";
import { HttpStatus } from "../domain/enums/HttpStatus";
import { ExceptionError } from "../domain/types/ExceptionError";

export const removeUndefined = (arr: any) => {
  for (const key in arr) {
    if (arr[key] === undefined) {
      delete arr[key];
    }
  }

  return arr;
};

export const ExceptionResponse = (e, res) => {
  logger.info(`[VOLDEMORT exceptionResponse] e: ${JSON.stringify(e)}`);
  if (e instanceof DomainException || e instanceof RequestException) {
    if (e.getData()?.length > 0) {
      res.status(HttpStatus.BAD_REQUEST).send({
        code: e.getErrorCode(),
        message: e.getMessage(),
        data:
          e instanceof RequestException ? prepareErrorData(e.getData()) : null,
      });
      return;
    }

    res
      .status(HttpStatus.BAD_REQUEST)
      .send({ code: e.getErrorCode(), message: e.getMessage() });
    return;
  }

  res.status(HttpStatus.INTERNAL_SERVER_ERROR).send({ message: e.message });
};

// TODO esto aplica apenas para prime trust
const prepareErrorData = (data: any): ExceptionResponseData => {
  const errors: ExceptionError[] = [];
  data.forEach((err: any): void => {
    errors.push({
      field: err.source.pointer.replace("/data/attributes/", ""),
      message: err.detail,
    });
  });

  return {
    warning: errors,
  };
};
