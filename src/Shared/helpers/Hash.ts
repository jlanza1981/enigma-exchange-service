import bcrypt = require("bcryptjs");

export async function Encrypt(plain: string): Promise<string> {
  return await bcrypt.hash(plain, 10);
}

export async function CheckPassword(
  plainPassword: string,
  hashPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(plainPassword, hashPassword);
}
