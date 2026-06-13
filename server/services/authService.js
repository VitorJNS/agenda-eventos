import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

export function validateAdminCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedPassword = String(password || "").trim();

  return normalizedEmail === env.adminEmail.trim().toLowerCase() && normalizedPassword === env.adminPassword.trim();
}

export function signAdminToken() {
  return jwt.sign({ role: "admin", email: env.adminEmail }, env.jwtSecret, {
    expiresIn: "12h",
  });
}

export function verifyAdminToken(token) {
  return jwt.verify(token, env.jwtSecret);
}
