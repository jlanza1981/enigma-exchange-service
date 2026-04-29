import { ClientsType } from "../../src/Clients/domain/types/Clients.type";
import { Client } from "../../src/Clients/domain/Client";
import { ClientRepository } from "../../src/Clients/infrastructure/persistence/ClientRepository";

describe("Client", () => {
  it("should return data of the client", async () => {
    /*const clientfind = await ClientRepository.instance().findByClientId(
          "7fdfcfed-f4f6-4e3b-9bd6-b4d6c6fa788c",
        );*/

    /*const validate = await ClientRepository.instance().validateCredencials(
                                                                                                              {
                                                                                                                clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
                                                                                                                secretKey: "f8f5fd10-616f-42c7-86a8-e78cb8e7a81a",
                                                                                                              },
                                                                                                            );*/
    //console.log(validate);
    const payload: ClientsType = {
      name: "BELOBABAghbgd",
      registerNumber: "45566644566",
      serverWebHook: "http://localhost:8000",
    };
    const client = await Client.newClient(payload);
    await ClientRepository.instance().upsert(client);
    console.log("client", client);
  });
});
