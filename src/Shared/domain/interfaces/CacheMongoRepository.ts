import { Cache } from "../Cache";

export interface CacheMongoRepository {
  set(cacheObj: Cache): Promise<void>;

  get(key: string): Promise<Cache>;
}
