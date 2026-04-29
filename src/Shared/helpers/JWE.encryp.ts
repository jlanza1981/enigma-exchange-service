import jose = require("node-jose");

export const EncryptData = async (payload: any, publicKey: string) => {
  const publicKeyBuffer = Buffer.from(publicKey, "base64");

  const keystore = jose.JWK.createKeyStore();
  const jwk = await keystore.add(publicKeyBuffer, "pem");
  return await jose.JWE.createEncrypt({ format: "compact" }, jwk)
    .update(JSON.stringify(payload))
    .final();
};
