import { FastifyInstance } from "fastify";
import { AccountController } from "../controller/account/AccountController";
import { AccountType } from "../../Account/domain/types/Account.type";

const accountRoute = async (fastify: FastifyInstance) => {
  fastify.post("/create", {}, async (req, res) => {
    return await AccountController.create(req.body as AccountType, res);
  });
};
export default accountRoute;
