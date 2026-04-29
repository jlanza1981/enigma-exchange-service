import { FastifyInstance } from "fastify";
import { ProvidersController } from "../controller/account/ProvidersController";
import { ProvidersPayload } from "../../Account/domain/types/ProvidersPayload.type";

const providersRoute = async (fastify: FastifyInstance) => {
  fastify.post("/create", {}, async (req, res) => {
    return await ProvidersController.create(req.body as ProvidersPayload, res);
  });
};
export default providersRoute;
