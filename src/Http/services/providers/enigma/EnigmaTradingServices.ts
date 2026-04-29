import axios, { AxiosInstance } from "axios";
import { IExchangeProviderService } from "../../../../Exchanges/domain/interfaces/ExchangeProviderService.interface";
import { CreateExchangeResponse } from "../../../../Exchanges/domain/types/CreateExchangeResponse.type";
import { logger } from "../../../../app";
import { requestExchangeResponseDTO } from "../../../../Exchanges/infrastructure/DTO/requestExchangeResponseDTOEnigma";
import { AcceptExchangeResponse } from "../../../../Exchanges/domain/types/AcceptExchangeResponse.type";
import { RequestExchangePayload } from "../../../../Exchanges/domain/types/RequestExchangePayload.type";
import { AcceptExchangePayload } from "../../../../Exchanges/domain/types/AcceptExchangePayload.type";
import * as https from "https";
import { SNSMessage } from "../../../../Shared";
import { acceptExchangeResponseDTO } from "../../../../Exchanges/infrastructure/DTO/acceptExchangeResponseDTOEnigma";
import { AssetsFiat } from "../../../../Exchanges/domain/enums/AssetsFiat.enum";
import { OperationType } from "../../../../Exchanges/domain/enums/OperationType.enum";
import { LoggerError } from "../../../../Shared/helpers/LoggerError";
import { QueueTopic } from "../../../../Exchanges/domain/enums/QueueTopic.enum";

export class EnigmaTradingServices implements IExchangeProviderService {
  private static _instance: EnigmaTradingServices;
  protected client: AxiosInstance;
  protected header: object;

  constructor() {
    this.header = {
      headers: {
        "X-API-KEY": process.env.ENIGMA_API_TOKEN,
        "content-type": "application/json",
      },
    };

    this.client = axios.create({
      baseURL: process.env.ENIGMA_URL,
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
    });
  }

  public static instance(): EnigmaTradingServices {
    if (this._instance) {
      return this._instance;
    }
    this._instance = new EnigmaTradingServices();
    return this._instance;
  }

  async createExchange(
    exchangePayload: RequestExchangePayload,
  ): Promise<CreateExchangeResponse> {
    const payload = {
      instrument: exchangePayload.instrument,
      side: exchangePayload.side,
    };
    exchangePayload.sourceAssetCode == AssetsFiat.USD
      ? (payload["nominal"] = exchangePayload.quantity)
      : (payload["quantity"] = exchangePayload.quantity);
    logger.info(`payload createExchange` + JSON.stringify(payload));
    try {
      const result = await this.client.post("/rfq", payload, this.header);

      return requestExchangeResponseDTO(result.data);
    } catch (e) {
      const message =
        "El error ocurrio en el metodo createExchange, status: " +
        e?.response?.status +
        " " +
        JSON.stringify(e?.response.data);
      this.handleErrorResponse(message);
      LoggerError(
        "[EnigmaIntegration] createExchange",
        e.message,
        e?.status,
        e?.response?.data,
      );
    }
  }

  async acceptExchange(
    acceptExchange: AcceptExchangePayload,
  ): Promise<AcceptExchangeResponse> {
    const payload = {
      order_type:
        acceptExchange.side == OperationType.BUY ? "market-nominal" : "market",
      side: acceptExchange.side,
      instrument: acceptExchange.instrument,
    };
    acceptExchange.side == OperationType.BUY
      ? (payload["nominal"] = acceptExchange.quantity)
      : (payload["quantity"] = acceptExchange.quantity);

    logger.info(`payload acceptExchange` + JSON.stringify(payload));

    try {
      const result = await this.client.post("/order", payload, this.header);

      return acceptExchangeResponseDTO(result.data, result.status);
    } catch (e) {
      const message =
        "El error ocurrio en el metodo acceptExchange, status: " +
        " " +
        e?.response?.status +
        " " +
        JSON.stringify(e?.response.data);
      this.handleErrorResponse(message);
      LoggerError(
        "[EnigmaIntegration] acceptExchange",
        e?.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }

  async getBalance(): Promise<any> {
    try {
      const result = await this.client.get("/balance", this.header);

      return result.data;
    } catch (e) {
      const message =
        "El error ocurrio en el metodo getBalance, status: " +
        " " +
        e?.response?.status +
        " " +
        JSON.stringify(e?.response.data);
      this.handleErrorResponse(message);
      LoggerError(
        "[EnigmaIntegration] getBalance",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }

  private async handleErrorResponse(message) {
    await SNSMessage.instance().transmissionMessage(
      JSON.stringify({
        channel: "test",
        message: JSON.stringify(message),
        type: "MESSAGE",
      }),
      QueueTopic.TOPIC_SEND_SLACK_MESSAGE,
    );
  }
}
