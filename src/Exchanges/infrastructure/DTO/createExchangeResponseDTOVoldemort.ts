import { CreateExchangeResponseDTO } from "../../domain/types/CreateExchangeResponseDTO.type";
import { Exchange } from "../../domain/exchange";

export const createExchangeResponseDTO = (
  exchange: Exchange,
): CreateExchangeResponseDTO => {
  const amountWithFee =
    exchange.getdestinationDetailsExchange().amountCredit -
    exchange.getFeeVoldemort();
  return {
    exchangeId: exchange.getExchangeId(),
    clientId: exchange.getClientId(),
    type: exchange.getType(),
    status: exchange.getStatus(),
    createdAt: exchange.getCreateAt(),
    sourceDetails: {
      assetCode: exchange.getSourceDetailsExchange().assetCode,
      amountDebit: exchange.getSourceDetailsExchange().amountDebit,
    },
    destinationDetails: {
      assetCode: exchange.getdestinationDetailsExchange().assetCode,
      amountCredit: amountWithFee,
    },
  };
};
