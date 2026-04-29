import { FastifyInstance } from "fastify";
import { CounterpartyController } from "../controller/couterparty/counterpartyController";
import validatorRegisterBeneficiaryBank from "../validator/ValidatorRegisterBeneficiaryBank";
import validatorRegisterBeneficiaryAsset from "../validator/ValidatorRegisterBeneficiaryAsset";

const counterpartyRoute = async (fastify: FastifyInstance) => {
  fastify.post(
    "/register-counterparty-fiat",
    { preHandler: validatorRegisterBeneficiaryBank },
    async (req, res) => {
      return await CounterpartyController.registerCounterpartyFiat(
        req.body,
        res,
      );
    },
  );
  fastify.post(
    "/register-counterparty-asset",
    { preHandler: validatorRegisterBeneficiaryAsset },
    async (req, res) => {
      return await CounterpartyController.registerCounterpartyAsset(
        req.body,
        res,
      );
    },
  );
  fastify.post("/verify-counterparty", {}, async (req, res) => {
    return await CounterpartyController.searchCounterparty(res);
  });
};
export default counterpartyRoute;
