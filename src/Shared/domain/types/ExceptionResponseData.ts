import { ExceptionError } from "./ExceptionError";

export type ExceptionResponseData = {
  [key: string]: ExceptionError[];
};
