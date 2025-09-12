"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { routes } from "../config/routes";

export const TelegramBackButton = () => {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined" || !window.Telegram?.WebApp?.BackButton) {
      return;
    }

    const backButton = window.Telegram.WebApp.BackButton;

    const excludeRoutes = [routes.home];

    const shouldHide = excludeRoutes.includes(pathname);

    if (shouldHide) {
      backButton.hide();
    } else {
      backButton.show();
      backButton.onClick(() => {
        router.back();
      });
    }

    return () => {
      backButton.offClick(router.back);
      backButton.hide();
    };
  }, [pathname, router]);

  return null;
};
