import { generateKeyPairSync } from "crypto";

export const GenerateCredentials = async (): Promise<any> => {
  // Generar un par de claves RSA
  const { publicKey, privateKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048, // longitud de la clave, 2048 bits es un tamaño comúnmente usado
  });
  const pub = publicKey.export({ type: "spki", format: "pem" }).toString();
  const pubBuffer = Buffer.from(pub).toString("base64");
  console.log("---------------------------------------------------");
  const prv = privateKey.export({ type: "pkcs1", format: "pem" }).toString();
  const prvBuffer = Buffer.from(prv).toString("base64");
  return { publicKey: pubBuffer, privateKey: prvBuffer };
};
