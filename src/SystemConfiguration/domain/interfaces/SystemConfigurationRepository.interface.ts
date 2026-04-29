import { FeeSwap } from "../FeeSwap";

export interface ISystemConfigurationRepository {
  getIntegratorSwapFee(): Promise<FeeSwap>;

  getNobaFee(): Promise<FeeSwap>;

  getDefaultFeeSwap(): Promise<FeeSwap>;
}
