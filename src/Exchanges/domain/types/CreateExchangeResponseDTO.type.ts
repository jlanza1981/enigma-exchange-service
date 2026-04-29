import { ExchangeStatus } from "../enums/ExchangeStatus.enum";

export type CreateExchangeResponseDTO = {
  exchangeId: string;
  clientId: string;
  type: string;
  status: ExchangeStatus;
  createdAt: Date;
  sourceDetails: {
    assetCode: string;
    amountDebit: number;
  };
  destinationDetails: {
    assetCode: string;
    amountCredit: number;
  };
};
