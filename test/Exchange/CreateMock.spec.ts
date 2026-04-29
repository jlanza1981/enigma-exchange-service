import { createMock } from "ts-auto-mock";
import { IExchangeRepository } from "../../src/Exchanges/domain/interfaces/ExchangeRepository.interface";
import { OperationType } from "../../src/Exchanges/domain/enums/OperationType.enum";
import { MessageBus } from "../../src/Shared/domain/interfaces/MessageBus";
import { IInstrumentsRepository } from "../../src/Instrument/domain/interfaces/InstrumentRepository.interface";
import { IExchangeProviderService } from "../../src/Exchanges/domain/interfaces/ExchangeProviderService.interface";
import { CreateExchange } from "../../src/Exchanges/applications/CreateExchange";
import instrumentReturnToDBMock from "../mocks/ReturnBDInstument.mock";
import { CreateExchangeResponse } from "../../src/Exchanges/domain/types/CreateExchangeResponse.type";
import { Exchange } from "../../src/Exchanges/domain/exchange";
import { ExchangeStatus } from "../../src/Exchanges/domain/enums/ExchangeStatus.enum";
import { Instruments } from "../../src/Instrument/domain/Instrument";
import { IClientRepository } from "../../src/Clients/domain/interfaces/ClientRepository.interface";

const payload = {
  clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
  side: OperationType.SELL,
  quantity: 0.001,
  instrument: "BTC-USD",
  sourceAssetCode: "BTC",
};
describe("Create Exchange", () => {
  let createExchanges: CreateExchange;
  const mockExchangeMongoRepository = createMock<IExchangeRepository>();
  const mockNativeEventBus = createMock<MessageBus>();
  const instrumentsMongoRepository = createMock<IInstrumentsRepository>();
  const mockEnigmaExchangeServices = createMock<IExchangeProviderService>();
  const clientMongoRepository = createMock<IClientRepository>();
  const instrument: Instruments = instrumentReturnToDBMock(payload.instrument);
  const mockExchangeResponseService: CreateExchangeResponse =
    createMock<CreateExchangeResponse>();
  let mockExchange: Exchange;
  let exchangeParameters: any;
  beforeEach(() => {
    createExchanges = new CreateExchange(
      mockEnigmaExchangeServices,
      mockExchangeMongoRepository,
      instrumentsMongoRepository,
      clientMongoRepository,
    );
    exchangeParameters = {
      clientId: payload.clientId,
      type: mockExchangeResponseService.side,
      price: mockExchangeResponseService.price,
      sourceDetails: {
        assetCode: payload.side == OperationType.BUY ? "USD" : "BTC",
        amountDebit: payload.quantity,
        amountWithCommission: 0,
      },
      destinationDetails: {
        assetCode: payload.side == OperationType.BUY ? "BTC" : "USD",
        amountCredit:
          mockExchangeResponseService.side == OperationType.BUY
            ? mockExchangeResponseService.quantity
            : mockExchangeResponseService.quantity *
              mockExchangeResponseService.price,
        price: mockExchangeResponseService.price,
      },
      status: ExchangeStatus.REQUESTED,
      instrument: mockExchangeResponseService.instrument,
      amountBase: payload.quantity,
    };
  });
  afterEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
  });

  it("exchange created", async () => {
    mockExchange = Exchange.newExchange(exchangeParameters);
    const spyInstrumentsMongoRepository = jest
      .spyOn(instrumentsMongoRepository, "findInstrumentByCodeAndProvider")
      .mockResolvedValue(instrument);

    const spyMockEnigmaExchangeServices = jest
      .spyOn(mockEnigmaExchangeServices, "createExchange")
      .mockResolvedValue(mockExchangeResponseService);

    const spyCreateNewExchange = jest
      .spyOn(Exchange, "newExchange")
      .mockImplementation(() => mockExchange);
    const spyExchangeRepository = jest
      .spyOn(mockExchangeMongoRepository, "upsert")
      .mockResolvedValue();
    const spyMessageBus = jest
      .spyOn(mockNativeEventBus, "transmissionMessage")
      .mockResolvedValue();

    await createExchanges.run(payload);
    // expect instrument
    expect(spyInstrumentsMongoRepository).toHaveBeenCalled();
    expect(spyInstrumentsMongoRepository).toHaveBeenCalledWith(
      payload.instrument,
      process.env.ENIGMA_PROVIDER_ID,
    );
    expect(spyInstrumentsMongoRepository).toHaveBeenCalledTimes(1);
    // expect exchangeService createExchange
    expect(spyMockEnigmaExchangeServices).toHaveBeenCalled();
    expect(spyMockEnigmaExchangeServices).toHaveBeenCalledWith(payload);
    expect(spyMockEnigmaExchangeServices).toHaveBeenCalledTimes(1);

    // expect createNewExchange
    expect(spyCreateNewExchange).toHaveBeenCalled();
    expect(spyCreateNewExchange).toHaveBeenCalledTimes(1);
    expect(spyCreateNewExchange).toHaveBeenCalledWith(exchangeParameters);
    spyCreateNewExchange.mockRestore();
    // expect exchangeRepository addExchange
    expect(spyExchangeRepository).toHaveBeenCalled();
    expect(spyExchangeRepository).toHaveBeenCalledTimes(1);
    expect(spyExchangeRepository).toHaveBeenCalledWith(mockExchange);
    //expec MessageBus
    expect(spyMessageBus).toHaveBeenCalled();
    expect(spyMessageBus).toHaveBeenCalledTimes(1);
  });
  /*describe("Create Exchange not", () => {
                                                                                                                                it("exchange created not", async () => {
                                                                                                                                  const spyInstrumentsMongoRepository = jest
                                                                                                                                    .spyOn(instrumentsMongoRepository, "findInstrumentByCodeAndProvider")
                                                                                                                                    .mockResolvedValue(undefined);
                                                                                                                                  await createExchanges.run(payload);
                                                                                                                        
                                                                                                                                  expect(spyInstrumentsMongoRepository).toHaveBeenCalled();
                                                                                                                                  expect(spyInstrumentsMongoRepository).toHaveBeenCalledWith(
                                                                                                                                    payload.instrument,
                                                                                                                                    process.env.ENIGMA_PROVIDER_ID,
                                                                                                                                  );
                                                                                                                                  expect(spyInstrumentsMongoRepository).toHaveBeenCalledTimes(1);
                                                                                                                                });
                                                                                                                              });*/
});
