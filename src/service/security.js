import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode("jUst-testing12343363465");

export function encode(phone) {
  return new SignJWT({ phone })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);
}

export async function decode(token) {
  const { payload } = await jwtVerify(token, secret);
  return payload;
}
