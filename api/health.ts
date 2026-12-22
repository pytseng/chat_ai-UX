import type { VercelRequest, VercelResponse } from "@vercel/node";
import { CHAT_MODEL, formatChatModelLabel } from "../lib/chatModel.js";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  res.status(200).json({
    ok: true,
    hasKey: Boolean(process.env.ANTHROPIC_API_KEY),
    model: CHAT_MODEL,
    modelLabel: formatChatModelLabel(CHAT_MODEL),
    recordingMode: process.env.RECORDING_MODE === "true",
    guardrailsEnabled: process.env.RECORDING_MODE !== "true",
  });
}
