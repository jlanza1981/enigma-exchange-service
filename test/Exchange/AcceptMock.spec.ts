import { AcceptExchange } from "../../src/Exchanges/applications/AcceptExchange";
import exchangeReturnToDBMock from "../mocks/ReturnBDExchange.mock";
import { Exchange } from "../../src/Exchanges/domain/exchange";
import { createMock } from "ts-auto-mock";
import { IExchangeRepository } from "../../src/Exchanges/domain/interfaces/ExchangeRepository.interface";
import { IExchangeProviderService } from "../../src/Exchanges/domain/interfaces/ExchangeProviderService.interface";

describe("Accept Exchange", () => {
  let AcceptExchanges: AcceptExchange;
  const exchangeId = "63128428-46dd-415d-b471-34e065a4da5c";
  const exchange: Exchange = exchangeReturnToDBMock(exchangeId);
  const mockExchangeMongoRepository = createMock<IExchangeRepository>();
  const mockEnigmaExchangeServices = createMock<IExchangeProviderService>();
  beforeEach(() => {
    AcceptExchanges = new AcceptExchange(
      mockEnigmaExchangeServices,
      mockExchangeMongoRepository,
    );
  });
  afterEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
  });
});
describe("Accept Exchange not", () => {
  let AcceptExchanges: AcceptExchange;
  const exchangeId = "63128428-46dd-415d-b471-34e065a4da5c";
  const mockExchangeMongoRepository = createMock<IExchangeRepository>();
  const mockEnigmaExchangeServices = createMock<IExchangeProviderService>();
  beforeEach(() => {
    AcceptExchanges = new AcceptExchange(
      mockEnigmaExchangeServices,
      mockExchangeMongoRepository,
    );
  });
  afterEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
  });
  it("exchange created not", async () => {
    const spyExchangeMongoRepository = jest
      .spyOn(mockExchangeMongoRepository, "findExchangeById")
      .mockResolvedValue(undefined);
    await AcceptExchanges.run(exchangeId);
    expect(spyExchangeMongoRepository).toHaveBeenCalled();
    expect(spyExchangeMongoRepository).toHaveBeenCalledWith(exchangeId);
    expect(spyExchangeMongoRepository).toHaveBeenCalledTimes(1);
  });
});
