import { FastifyInstance } from "fastify";
import { WithdrawalsController } from "../controller/withdrawals/WithdrawalsController";

const withdrawalsRoute = async (fastify: FastifyInstance) => {
  fastify.post("/make-external-withdrawal", {}, async (req, res) => {
    return await WithdrawalsController.create(req.body, res);
  });
};
export default withdrawalsRoute;
