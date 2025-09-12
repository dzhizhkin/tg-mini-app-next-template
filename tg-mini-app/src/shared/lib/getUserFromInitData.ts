import { NextRequest } from "next/server";
import { validateInitData } from "./validateInitData";

export async function getUserFromInitData(req: NextRequest) {
  const initData = req.headers.get("X-Telegram-Init-Data");

  if (!initData) throw new Error("Missing initData");

  const parsedInitData = validateInitData(initData);

  return parsedInitData;
}
