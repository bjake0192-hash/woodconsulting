import Script from "next/script";

/**
 * Google Analytics 4 loader.
 *
 * Only renders when NEXT_PUBLIC_GA_ID is set, so existing/absent tracking
 * installations are never duplicated and local builds stay script-free.
 */
export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
          window.gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
