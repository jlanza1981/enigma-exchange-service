import axios, { AxiosInstance } from "axios";
import { HttpMethod } from "aws-sdk/clients/appmesh";
import { MongoCache } from "../../../../Shared";
import { logger } from "../../../../app";
import { Cache } from "../../../../Shared/domain/Cache";
import { LoggerErrorLeyer2 } from "./Helpers";
import { HttpStatus } from "../../../../Shared/domain/enums/HttpStatus";

export class HttpLayer2Service {
  protected client: AxiosInstance;
  protected URLEndpoint: string;
  protected payload: any;
  protected method: HttpMethod;
  private cache: MongoCache;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.LAYER2_URL,
    });

    this.cache = new MongoCache();
  }

  protected async getHeader(signEndPoint = true) {
    const token = await this.getToken();

    const header = {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    };

    if (process.env.NODE_ENV === "prod" && signEndPoint) {
      const { signature, timestamp } = this.genSignature();

      header.headers["x-signature"] = signature;
      header.headers["x-timestamp"] = timestamp;
    }

    return header;
  }

  protected async auth(): Promise<string> {
    logger.info(`Authenticate against layer2`);

    const config = {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Basic " + process.env.LAYER2_TOKEN,
      },
    };

    const url: string =
      process.env.NODE_ENV !== "prod"
        ? "https://auth.layer2financial.com/oauth2/ausbdqlx69rH6OjWd696/v1/token?grant_type=client_credentials&scope="
        : "https://layer2financial.okta.com/oauth2/ausj0isa571aIN3mL696/v1/token?grant_type=client_credentials&scope=";

    const scope: string =
      "subscriptions:write+subscriptions:read+accounts:read+settlements:read+customers:read+customers:write+accounts:write+withdrawals:read+withdrawals:write+adjustments:read+adjustments:write+exchanges:read+exchanges:write+transfers:read+transfers:write+deposits:read+deposits:write+applications:read+applications:write";

    try {
      const clientAxios = axios.create();

      const response = await clientAxios.post(url + scope, {}, config);

      await this.setCacheToken(response.data.access_token);

      return response.data.access_token;
    } catch (e) {
      logger.error(
        `Error de autenticación contra layer2 status ${e?.response?.status}`,
      );

      LoggerErrorLeyer2(
        "auth",
        e.message,
        HttpStatus.INTERNAL_SERVER_ERROR.toString(),
        e?.response?.data,
      );
    }
  }

  private async getToken(): Promise<string> {
    const layer2Token = await this.cache.get("layer2-token");

    if (!layer2Token) {
      return await this.auth();
    }

    logger.info(`Authentication token retrieved from cache`);

    const diff =
      new Date(layer2Token.toPrimitives().value.date).getTime() -
      new Date().getTime();

    if (
      Math.round(diff / (1000 * 60)) > 15 &&
      process.env.NODE_ENV !== "prod"
    ) {
      return await this.auth();
    } else if (Math.round(diff / (1000 * 60)) > 720) {
      return await this.auth();
    }

    return layer2Token.toPrimitives().value.token;
  }

  private async setCacheToken(token: string) {
    const layer2Token = await this.cache.get("layer2-token");
    if (!layer2Token) {
      await this.cache.set(
        Cache.fromPrimitives(null, "layer2-token", {
          token: token,
          date: new Date(),
        }),
      );
      return;
    }

    layer2Token.setUpdateValue({
      token: token,
      date: new Date(),
    });

    await this.cache.set(layer2Token);
  }

  private genSignature(): { signature: string; timestamp: number } {
    const crypto = require("crypto");

    const timestamp = new Date().getTime();

    const message: string = `${timestamp}${this.method}${
      this.URLEndpoint
    }${JSON.stringify(this.payload)}`;

    const hexToPem = (hexString, type = "PUBLIC") => {
      const base64String = Buffer.from(hexString, "hex").toString("base64");
      const header = `-----BEGIN ${type} KEY-----\n`;
      const footer = `\n-----END ${type} KEY-----`;
      return header + base64String.match(/.{1,64}/g).join("\n") + footer;
    };

    const signMessage = (privateKeyPem: string, message: string) => {
      return crypto
        .sign(null, Buffer.from(message, "utf8"), privateKeyPem)
        .toString("hex");
    };

    const privateKeyPem = hexToPem(process.env.SIGNATURE_KEY, "PRIVATE");

    return {
      signature: signMessage(privateKeyPem, message),
      timestamp: timestamp,
    };
  }
}
