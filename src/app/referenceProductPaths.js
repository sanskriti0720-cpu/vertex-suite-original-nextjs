import products from "../content/reference-products/index.json";

const aliases = {
  "/channels/instagram": "instagram-dm-automation",
  "/instagram": "instagram-dm-automation",
  "/products/instagram": "instagram-dm-automation",
  "/products/rcs": "rcs-business-messaging",
  "/products/sms": "sms-otp-api",
  "/products/whatsapp-pay": "whatsapp-payment",
  "/products/ctwa-ads": "click-to-whatsapp-ads",
  "/products/messaging-apis": "messaging-api",
  "/products/voice-apis": "voice-api",
  "/products/verification-apis": "verification-api",
  "/products/email-apis": "email-api",
};

export const referenceProductPaths = Object.keys(products).map((slug) =>
  slug === "index" ? "/products" : `/products/${slug}`
);

export function findReferenceProduct(pathname) {
  const route = pathname?.replace(/\/$/, "");
  if (route === "/products/index") return null;
  const slug = aliases[route] ??
    (route === "/products" ? "index" : route?.match(/^\/products\/([a-z0-9-]+)$/)?.[1]);

  return slug && Object.hasOwn(products, slug) ? { slug, ...products[slug] } : null;
}
