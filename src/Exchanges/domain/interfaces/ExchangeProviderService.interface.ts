import { CreateExchangeResponse } from "../types/CreateExchangeResponse.type";
import { AcceptExchangeResponse } from "../types/AcceptExchangeResponse.type";
import { AcceptExchangePayload } from "../types/AcceptExchangePayload.type";
import { RequestExchangePayload } from "../types/RequestExchangePayload.type";

export interface IExchangeProviderService {
  createExchange(
    exchangePayload: RequestExchangePayload,
  ): Promise<CreateExchangeResponse>;

  acceptExchange(
    acceptExchange: AcceptExchangePayload,
  ): Promise<AcceptExchangeResponse>;
}
