/* Cloudflare Pages Function at /api/chat: the shared AI endpoint in server/chat.mjs.
 * Environment variables are set in Cloudflare > Workers & Pages > the project > Settings. */
import { handleChat } from "../../server/chat.mjs";

export const onRequest = ({ request, env }) =>
  handleChat(request, env, request.headers.get("cf-connecting-ip") || "anon");
