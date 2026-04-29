import { InstructionDepositCrypto } from "../../../Account/domain/types/InstructionDepositCrypto.type";
import { InstructionDepositFiat } from "../../../Account/domain/types/InstructionDepositFiat.type";
import { InstructionsAchPabType } from "../../../Account/domain/types/InstructionsAchPab.type";

export type AsseCodeDepost = {
  assetCode: string;
  instructionForDeposit:
    | InstructionDepositFiat
    | InstructionDepositCrypto
    | InstructionsAchPabType;
};
