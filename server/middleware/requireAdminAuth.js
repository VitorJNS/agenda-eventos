import { verifyAdminToken } from "../services/authService.js";

export function requireAdminAuth(request, response, next) {
  const authorizationHeader = request.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    response.status(401).json({ error: "Não autenticado." });
    return;
  }

  const token = authorizationHeader.replace("Bearer ", "");

  try {
    request.admin = verifyAdminToken(token);
    next();
  } catch (error) {
    response.status(401).json({ error: "Token inválido ou expirado." });
  }
}
