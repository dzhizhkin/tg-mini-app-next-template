import crypto from "crypto";

const BOT_TOKEN = process.env.BOT_TOKEN!;
const BOT_SECRET = crypto
  .createHmac("sha256", "WebAppData")
  .update(BOT_TOKEN)
  .digest();

export function validateInitData(initData: string) {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash")!;
  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join("\n");

  const hmac = crypto
    .createHmac("sha256", BOT_SECRET)
    .update(dataCheckString)
    .digest("hex");

  if (hmac !== hash) {
    throw new Error("Invalid initData signature");
  }

  const rawData: Record<string, string> = Object.fromEntries(params.entries());
  return {
    chat_id: rawData.user ? JSON.parse(rawData.user).id : undefined,
    user_data: rawData.user ? JSON.parse(rawData.user) : null,
    query: rawData,
  };
}
