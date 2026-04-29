import { DepositStatus } from "../enums/DepositStatus.enum";
import { NetworkBank } from "../enums/NetworkBank.enum";

export type DepositInformation = {
  date: Date;
  instructionDepositId: string;
  depositId: string;
  status: DepositStatus;
  networkBank?: NetworkBank;
  amount: number;
};
