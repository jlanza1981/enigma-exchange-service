import { ISystemConfigurationRepository } from "../domain/interfaces/SystemConfigurationRepository.interface";
import { FeeSwapDTO } from "../domain/types/FeeSwap.type";
import { FeeSwap } from "../domain/FeeSwap";
import { ObjectId } from "mongodb";
import { MongoClientFactory, MongoRepository } from "../../Shared";

type SystemConfig = {
  _id: ObjectId;
  feeSwap: FeeSwapDTO;
};

export class SystemConfigurationRepository
  extends MongoRepository<any>
  implements ISystemConfigurationRepository
{
  private static _instance: SystemConfigurationRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  static instance(): ISystemConfigurationRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new SystemConfigurationRepository();
    return this._instance;
  }

  collectionName(): string {
    return "system_configuration";
  }

  async getDefaultFeeSwap(): Promise<FeeSwap> {
    const collection = await this.collection();

    const result = await collection.findOne<SystemConfig>();

    if (!result) {
    }

    return FeeSwap.fromPrimitives(result.feeSwap);
  }

  getIntegratorSwapFee(): Promise<FeeSwap> {
    return Promise.resolve(undefined);
  }

  getNobaFee(): Promise<FeeSwap> {
    return Promise.resolve(undefined);
  }
}
