import jose = require("node-jose");

export const decryptData = async (
  jwe: string,
  privateKey: string,
): Promise<any> => {
  // Decodificar la clave privada de Base64 a PEM
  const privateKeyPEM = Buffer.from(privateKey, "base64").toString();
  // Crear un keystore y agregar la clave privada
  const keystore = jose.JWK.createKeyStore();
  const jwk = await keystore.add(privateKeyPEM, "pem");
  // Descifrar el JWE
  const result = await jose.JWE.createDecrypt(jwk).decrypt(jwe);
  // Devolver los datos descifrados
  return JSON.parse(result.plaintext.toString());
};
