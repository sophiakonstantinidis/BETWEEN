/* Netlify wrapper for the shared AI endpoint in server/chat.mjs (kept while Between moves to
 * Cloudflare Pages; remove it once Netlify is no longer used). */
import { handleChat } from "../../server/chat.mjs";

export default (req, context) =>
  handleChat(req, process.env, context?.ip || req.headers.get("x-nf-client-connection-ip") || "anon");

export const config = { path: "/api/chat" };
