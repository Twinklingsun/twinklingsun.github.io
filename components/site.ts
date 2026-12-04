/**
 * Public site URL. Deploy workflow overrides this via NEXT_PUBLIC_SITE_URL
 * (GitHub Pages base_url — custom domain when configured).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://twinklingdev.ru"
).replace(/\/$/, "");

export const SITE_NAME = "Twinkling";

export const SITE_TITLE = "Twinkling · Разработка – боты для MAX и Telegram, веб-сервисы";

export const SITE_DESCRIPTION =
  "Веб-сервисы и боты для MAX и Telegram под ключ: приём оплат через Точка Банк, доставка СДЭК, админ-панели на Next.js и FastAPI, деплой на VPS. Договор и акты (самозанятый).";
