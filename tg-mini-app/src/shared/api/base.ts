import axios from "axios";
import { getInitData } from "../lib/getInitData";

const api = axios.create({
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const initData = getInitData();
  if (initData) {
    config.headers["X-Telegram-Init-Data"] = initData;
  }
  return config;
});

export { api };
