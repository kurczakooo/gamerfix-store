type OrderAddress = {
  first_name: string;
  last_name: string;
  company?: string | null;
  address_1?: string | null;
  address_2?: string | null;
  postal_code?: string | null;
  city?: string | null;
  province?: string | null;
  phone?: string | null;
};

type ReviewRequestEmailProps = {
  order: {
    display_id: number | string;
    created_at: string;
    email: string;
    shipping_address: OrderAddress;
  };
  storeUrl: string;
  googleReviewUrl: string;
};

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const renderIcons = (storeUrl: string) =>
  [
    "laptop192.webp",
    "ps5192.webp",
    "controller192.webp",
    "xbox192.webp",
    "phone192.webp",
  ]
    .map(
      (iconName) =>
        `<td width="20%" align="center"><img src="${storeUrl}/images/content/${iconName}" alt="" width="64" height="64" style="display:block; margin:0 auto; width:64px; height:64px; max-width:64px; border:0;" /></td>`,
    )
    .join("");

const renderIconRow = (storeUrl: string) =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;"><tr>${renderIcons(storeUrl)}</tr></table>`;

export const reviewRequestEmailHtml = (props: unknown): string => {
  const { order, storeUrl, googleReviewUrl } = props as ReviewRequestEmailProps;

  return `<!doctype html>
<html lang="pl" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="x-apple-disable-message-reformatting" />
    <meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=swap" rel="stylesheet" />
    <title>Wystaw nam opinię ${escapeHtml(String(order.display_id))}</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f4f6; color:#1f2937; font-family:Rubik, Arial, sans-serif;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent;">
      Podziel się swoją opinią o zamówieniu nr ${escapeHtml(String(order.display_id))}.
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; background-color:#f3f4f6;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%; max-width:640px; background-color:#ffffff;">
            <tr>
              <td style="padding:24px 40px 0;">
                ${renderIconRow(storeUrl)}
              </td>
            </tr>
            <tr>
              <td style="padding:40px 40px 28px; border-bottom:1px solid #e5e7eb;">
                <h1 style="margin:0 0 12px; color:#111827; font-size:28px; font-weight:700; line-height:36px;">${escapeHtml(order.shipping_address.first_name)}, dziękujemy za zaufanie Gamer Fix!</h1>
                <p style="margin:0; color:#374151; font-size:18px; line-height:28px;">Twoje zamówienie nr <strong>${escapeHtml(String(order.display_id))}</strong> zostało zrealizowane.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:40px 40px 8px;" align="center">
                <h2 style="margin:0 0 16px; color:#111827; font-size:22px; font-weight:700; line-height:28px; text-align:center;">Jak oceniasz naszą pracę?</h2>
                <p style="margin:0 0 32px; color:#374151; font-size:16px; line-height:26px; text-align:center; max-width:480px;">Jeśli jesteś zadowolony z zakupionego produktu / wykonanej usługi, wystaw nam opinię. Twoja recenzja pomoże nam się rozwijać i pomoże innym klientom podjąć decyzję.</p>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="center" bgcolor="#2563eb" style="border-radius:8px;">
                      <a href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding:14px 32px; color:#ffffff; font-size:16px; font-weight:700; line-height:24px; text-decoration:none; border-radius:8px;">Wystaw opinię na Google</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:32px 0 32px; color:#374151; font-size:16px; line-height:26px; text-align:center; max-width:480px;">Możesz również zeskanować poniższy kod QR, aby przejść bezpośrednio do wystawienia opinii.</p>
                <img
                  src="${storeUrl}/images/review-qr.png"
                  alt="Kod QR do wystawienia opinii w Google"
                  width="180"
                  height="180"
                  style="display:block; width:180px; height:180px; max-width:100%; margin:0 auto; border:0;"
                />
                <p style="margin:12px 0 0; color:#6b7280; font-size:13px; line-height:20px; text-align:center;">Dziękujemy za poświęcony czas!</p>
              </td>
            </tr>
            <tr>
              <td style="padding:40px 40px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; border-top:1px solid #e5e7eb;"><tr><td style="font-size:1px; line-height:1px;">&nbsp;</td></tr></table>
                <h2 style="margin:28px 0 8px; color:#111827; font-size:16px; font-weight:700; line-height:24px;">Potrzebujesz pomocy?</h2>
                <p style="margin:0; font-size:15px; line-height:24px;">
                  <a href="${storeUrl}/contact" target="_blank" rel="noopener noreferrer" style="color:#2563eb; text-decoration:underline;">Kontakt</a><br />
                  <a href="${storeUrl}/returns" target="_blank" rel="noopener noreferrer" style="color:#2563eb; text-decoration:underline;">Zwroty i reklamacje</a>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 40px 40px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; border-top:1px solid #e5e7eb;"><tr><td style="font-size:1px; line-height:1px;">&nbsp;</td></tr></table>
                <h2 style="margin:28px 0 8px; color:#111827; font-size:16px; font-weight:700; line-height:24px;">Sprawdź nasze produkty i usługi</h2>
                <p style="margin:0; font-size:15px; line-height:24px;">
                  <a href="${storeUrl}" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; text-decoration:underline;">gamerfix.pl</a>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px 32px;">
                ${renderIconRow(storeUrl)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};
