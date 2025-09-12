"use client";

import { ReactNode, useEffect, useState } from "react";

interface TelegramGuardProps {
  children: ReactNode;
}

const isDev = process.env.NODE_ENV === "development";

export const TelegramGuard = ({ children }: TelegramGuardProps) => {
  const [isTelegram, setIsTelegram] = useState<boolean | null>(null);

  useEffect(() => {
    if (isDev) {
      setIsTelegram(true);
      return;
    }

    // Динамическая загрузка SDK
    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-web-app.js";
    script.async = true;
    script.onload = () => {
      // Проверка после загрузки SDK
      const hasInitData = Boolean(window.Telegram?.WebApp?.initData);
      setIsTelegram(hasInitData);
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (isTelegram === null) {
    return (
      <div className="flex h-screen items-center justify-center">
        Загрузка...
      </div>
    );
  }

  if (!isTelegram) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-semibold">⚠️ Доступ запрещён</h1>
          <p className="text-gray-500 mt-2">
            Это приложение доступно только через Telegram Mini App.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
