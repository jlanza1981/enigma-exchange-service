import { FastifyInstance } from "fastify";
import { NotificationsController } from "../controller/notifications/NotificationsController";

const notificationRoute = async (fastify: FastifyInstance) => {
  fastify.post("/proccess-deposit", {}, async (req, res) => {
    return await NotificationsController.processDeposit(req.body, res);
  });
};
export default notificationRoute;
