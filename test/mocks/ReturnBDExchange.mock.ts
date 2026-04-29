import { createMock } from "ts-auto-mock";
import { Exchange } from "../../src/Exchanges/domain/exchange";

export default (exchangeId: string) => {
  return createMock<Exchange>({
    getExchangeId: () => exchangeId,
    getInstrument: () => "BTC-USD",
    getType: () => "sell",
    getSourceDetailsExchange: () => ({
      amountDebit: 6585.955124697139,
      assetCode: "USD",
      amountWithCommission: 0,
    }),
  });
};
