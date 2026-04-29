import { MongoCache } from "../../Shared";
import { Cache } from "../../Shared/domain/Cache";
import { logger } from "../../app";

export default async (body) => {
  const dataBuffer = Buffer.from(JSON.stringify(body)).toString("base64");

  const inCache = await MongoCache.instance().get("ASYNC-" + dataBuffer);

  if (!inCache) {
    const caches: Cache = Cache.fromPrimitives(
      null,
      "ASYNC-" + dataBuffer,
      body,
    );

    await MongoCache.instance().set(caches);
    return false;
  }

  logger.info(
    `[ASYNC  CACHE]: ${dataBuffer} YA ESTA SIENDO PROCESADO ${JSON.stringify(
      body,
    )} `,
  );

  return true;
};
