import { FeeSwapDTO } from "../../../SystemConfiguration";

export type FeeSwapPayload = {
  clientId: string;
  feeSwap: FeeSwapDTO;
};
