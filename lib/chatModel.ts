/** Anthropic model id used for chat. Keep in sync with SecretStash replies. */
export const CHAT_MODEL = "claude-opus-5-6";

/** Human label for chat UI, e.g. `claude-opus-5-6` → "Claude Opus 5.6". */
export function formatChatModelLabel(modelId: string = CHAT_MODEL): string {
  const raw = modelId.trim();
  if (!raw) return "Claude";

  const tokens = raw.replace(/^claude-/i, "").split(/[-_]/).filter(Boolean);
  if (tokens.length === 0) return "Claude";

  const nameParts: string[] = [];
  const versionParts: string[] = [];

  for (const token of tokens) {
    const isVersion = /^\d/.test(token) || versionParts.length > 0;
    if (isVersion) {
      versionParts.push(token);
      continue;
    }
    nameParts.push(token.charAt(0).toUpperCase() + token.slice(1));
  }

  const family = nameParts.join(" ") || "Claude";
  const version = versionParts.join(".");
  const body = version ? `${family} ${version}` : family;
  return /^claude\b/i.test(body) ? body : `Claude ${body}`;
}

/** Short chat reply when asked which model SecretStash uses. */
export function appInfoReply(modelId: string = CHAT_MODEL): string {
  const label = formatChatModelLabel(modelId);
  return `SecretStash uses ${label} (\`${modelId}\`).`;
}
