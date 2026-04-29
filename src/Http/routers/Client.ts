import { FastifyInstance } from "fastify";
import { ClientsType } from "../../Clients/domain/types/Clients.type";
import { ClientController } from "../controller/client/ClientController";
import { FeeSwapPayload } from "../../Clients/domain/types/FeeSwapPayload.type";

const clientRoute = async (fastify: FastifyInstance) => {
  fastify.post("/create", {}, async (req, res) => {
    return await ClientController.create(req.body as ClientsType, res);
  });
  fastify.post("/update-fee-swap", {}, async (req, res) => {
    return await ClientController.updateFeeSwap(
      req.body as FeeSwapPayload,
      res,
    );
  });
  fastify.post("/create-credentials", {}, async (req, res) => {
    console.log("req", req.body["clientId"]);
    return await ClientController.createCredentials(res);
  });
};

export default clientRoute;
