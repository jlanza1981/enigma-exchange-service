import { WithdrawalRequest } from "../WithdrawalRequest";
import { Criteria, Paginate } from "../../../Shared";

export interface IWithdrawalRequestRepository {
  upsert(withdrawal: WithdrawalRequest): Promise<void>;

  findByClient(
    clientId: string,
    page: number,
    rowPerPage: number,
  ): Promise<Paginate<WithdrawalRequest>>;

  findByWithdrawalId(
    withdrawalId: string,
  ): Promise<WithdrawalRequest | undefined>;

  list(criteria: Criteria): Promise<Paginate<WithdrawalRequest>>;
}
