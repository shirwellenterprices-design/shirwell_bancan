import { GTM_ID, isGtmConfigured } from "@/config/gtm";

/** Exact GTM noscript iframe — immediately after the opening `<body>` tag. */
export function GoogleTagManagerNoScript() {
  if (!isGtmConfigured()) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
