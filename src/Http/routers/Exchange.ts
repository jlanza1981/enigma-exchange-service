import { ExchangeController } from "../controller/exchange/ExchangeController";
import { FastifyInstance } from "fastify";
import Auth from "../middleware/Auth";

const exchangeRoute = async (fastify: FastifyInstance) => {
  fastify.post("/create", { preHandler: Auth }, async (req, res) => {
    return await ExchangeController.create(req.body, res);
  });

  fastify.post("/accept", { preHandler: Auth }, async (req, res) => {
    return await ExchangeController.accept(req.body["exchangeId"], res);
  });

  fastify.post("/search", { preHandler: Auth }, async (req, res) => {
    return await ExchangeController.search(req.body["exchangeId"], res);
  });
};

export default exchangeRoute;
