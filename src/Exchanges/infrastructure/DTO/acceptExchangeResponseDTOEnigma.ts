import { AcceptExchangeResponse } from "../../domain/types/AcceptExchangeResponse.type";

export const acceptExchangeResponseDTO = (
  jsonData: any,
  status: number,
): AcceptExchangeResponse => {
  return {
    id: jsonData.response.id,
    quantity:
      jsonData.response.side !== "buy"
        ? jsonData?.response?.nominal.toFixed(8)
        : jsonData?.response?.filled_quantity,
    nominal: jsonData.response.nominal.toFixed(8),
    instrument: jsonData.response.instrument,
    order_type: jsonData.response.side,
    executed_price: jsonData.response.executed_price,
    status: status,
    message: jsonData?.response?.message,
    detail: jsonData?.detail,
  };
};
