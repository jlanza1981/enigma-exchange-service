export enum ExchangeStatus {
  REQUESTED = "REQUESTED", //price request
  PENDING = "PENDING", //exchange accepted
  EXECUTED = "EXECUTED", // exchange executed is settlement executed
  IN_PROCESSING = "IN_PROCESSING", //settlement consolidate
  CANCELLED = "CANCELLED", //exchange cancelled
  NOTIFY_PAYMENT_IN_PROCESS = "NOTIFY_PAYMENT_IN_PROCESS",
  PAYMENT_ERROR_NOTIFICATION = "PAYMENT_ERROR_NOTIFICATION",
  PAYMENT_IN_PROCESS = "PAYMENT_IN_PROCESS",
}
