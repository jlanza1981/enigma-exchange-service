import { MongoCache } from "./mongodb";
import { Cache } from "../domain/Cache";
import { logger } from "../../app";

export const cache = async (body) => {
  const dataBuffer = Buffer.from(JSON.stringify(body)).toString("base64");

  const inCache = await MongoCache.instance().get("ASYNC-" + dataBuffer);

  if (!inCache) {
    const cache: Cache = Cache.fromPrimitives(
      null,
      "ASYNC-" + dataBuffer,
      body,
    );

    await MongoCache.instance().set(cache);
    return false;
  }

  logger.info(
    `[ASYNC  CACHE]: ${dataBuffer} YA ESTA SIENDO PROCESADO ${JSON.stringify(
      body,
    )} `,
  );

  return true;
};
