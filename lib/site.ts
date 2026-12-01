/** Public site address. Set NEXT_PUBLIC_SITE_URL on Vercel once the own domain is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dpsi-law.vercel.app").replace(/\/$/, "");

export const APP_STORE_URL = "https://apps.apple.com/gb/app/dpsi-law-interpreter-prep/id6759697681";

export const SITE_NAME = "DPSI Law: Interpreter Prep";

/**
 * The interpreter who checks every post before it goes live.
 * Fill in `name` (and optionally `credentials`) once confirmed; until then posts say
 * "checked by a public service interpreter" without a name.
 */
export const REVIEWER: { name: string; credentials: string } = {
  name: "",
  credentials: "",
};

export const CONTACT_EMAIL = "betterlifeoa@gmail.com";
