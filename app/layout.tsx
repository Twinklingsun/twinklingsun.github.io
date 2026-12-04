import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/components/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const ogImage = {
  url: "/case1/01-admin-list.png",
  width: 3071,
  height: 1920,
  alt: "Веб-админка цеха: воронка и список заказов из MAX-бота",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Артём", url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "разработка ботов MAX",
    "бот для MAX",
    "разработка Telegram-ботов",
    "бот с оплатой",
    "интеграция Точка Банк",
    "интеграция СДЭК",
    "веб-сервис под ключ",
    "админ-панель",
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "перенос бота с конструктора",
    "самозанятый разработчик",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

// Runs before paint: dark theme unless the visitor saved "light", applied without a flash;
// also enables reveal-on-scroll styles.
const headScript = `document.documentElement.classList.add("js");var t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light")document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="min-h-full bg-bg font-sans text-fg">{children}</body>
    </html>
  );
}
