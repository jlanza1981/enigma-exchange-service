import { CreateExchangeResponse } from "../../domain/types/CreateExchangeResponse.type";

export const requestExchangeResponseDTO = (
  jsonData: any,
): CreateExchangeResponse => {
  return {
    instrument: jsonData?.response?.instrument,
    quantity: jsonData?.response?.quantity,
    price: jsonData?.response?.quote_price,
    side: jsonData?.response?.side,
  };
};
