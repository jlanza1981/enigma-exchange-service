import { OperationType } from "../enums/OperationType.enum";

export type RequestExchangePayload = {
  clientId: string;
  instrument: string; //instrument symbol
  side: OperationType; //values "buy", "sell"
  quantity: number;
  sourceAssetCode: string;
};
