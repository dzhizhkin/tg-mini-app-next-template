"use client";

const MOCK_INIT_DATA = ""; // Your Mock Data for development

export const getInitData = () => {
  const isDev = process.env.NODE_ENV === "development";
  const initData = isDev
    ? MOCK_INIT_DATA
    : (window.Telegram?.WebApp?.initData ?? "");
  return initData;
};
