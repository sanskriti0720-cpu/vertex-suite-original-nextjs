 import { sitePath } from "../utils/sitePath.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/index.css";

import Script from "next/script";
import ClientChrome from "./ClientChrome";

export const metadata = {
  title: "Vertex Suite",
  description:
    "Connected communication and business solutions from Vertex Suite.",
  icons: {
    icon: sitePath("/favicon.svg"),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Dancing+Script:wght@400;500;600;700&family=Grand+Hotel&family=Great+Vibes&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Lobster&family=Manrope:wght@300;400;500;600;700;800&family=Noto+Sans:wght@300;400;500;600;700&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto:wght@300;400;500;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
        />
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/billabong" />
      </head>
      <body suppressHydrationWarning>
        <Script id="sw-cache-cleanup" strategy="afterInteractive">
          {`
            (function () {
              if ("serviceWorker" in navigator) {
                navigator.serviceWorker
                  .getRegistrations()
                  .then(function (registrations) {
                    registrations.forEach(function (registration) {
                      registration.unregister();
                    });
                  });
              }

              if (window.caches && caches.keys) {
                caches.keys().then(function (keys) {
                  keys.forEach(function (key) {
                    caches.delete(key);
                  });
                });
              }
            })();
          `}
        </Script>

        <ClientChrome>{children}</ClientChrome>
      </body>
    </html>
  );
}
