import * as AWS from "aws-sdk";
import { promisify } from "util";
import * as process from "node:process";

export const configEnv = async () => {
  const env = process.env.NODE_ENV !== "prod" ? "dev" : "prod";

  const secretsManager = new AWS.SecretsManager({
    region: "us-east-1",
  });

  const getSecretValuePromise = promisify(secretsManager.getSecretValue).bind(
    secretsManager,
  );

  const data = await getSecretValuePromise({ SecretId: `voldemort.${env}` });
  const secrets = JSON.parse(data.SecretString);

  for (const key in secrets) {
    process.env[key] = secrets[key];
  }
};
