// Single source of truth for contact details shown across the site.
// The values can be overridden at build time via the NEXT_PUBLIC_* env vars.
export const siteConfig = {
  /** Displayed number. */
  phone: process.env.NEXT_PUBLIC_PHONE ?? "01553 631 759",
  /** Dialable number for the tel: link. */
  phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF ?? "+441553631759",
  email: "hello@riskwood.co.uk",
  address: {
    street: "27 Old Market",
    city: "Wisbech",
    region: "Cambridgeshire",
    postcode: "PE13",
    country: "GB",
  },
};
