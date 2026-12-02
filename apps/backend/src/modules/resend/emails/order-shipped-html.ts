import {
  SERVICE_COLLECTION_TITLE,
  PRODUCT_COLLECTION_TITLE,
} from "./order-placed-confirmation-html";
import {
  escapeHtml,
  renderIconRow,
  formatMoney,
} from "./order-placed-confirmation-html";
import type {
  OrderMetadata,
  OrderItem,
  ShippingMethod,
  OrderAddress,
} from "./order-placed-confirmation-html";

type Order = {
  display_id: number | string;
  created_at: string;
  email: string;
  items: OrderItem[];
  shipping_address: OrderAddress;
  shipping_methods?: ShippingMethod[] | null;
  metadata?: OrderMetadata | null;
};

type OrderShippedEmailProps = {
  order: Order;
  storeUrl: string;
  trackingNumber?: string;
  trackingUrl?: string;
};

const setEmailTitle = (
  order: Order,
  hasProducts: boolean,
  hasServices: boolean,
) => {
  if (hasProducts && hasServices) {
    return `<h1 style="margin:0 0 12px; color:#111827; font-size:28px; font-weight:700; line-height:36px;">${escapeHtml(order.shipping_address.first_name!)}, właśnie wysłaliśmy twoje produkty i naprawiony sprzęt!</h1>`;
  } else if (hasProducts && !hasServices) {
    return `<h1 style="margin:0 0 12px; color:#111827; font-size:28px; font-weight:700; line-height:36px;">${escapeHtml(order.shipping_address.first_name!)}, twoje zamówienie zostało wysłane!</h1>`;
  } else if (hasServices && !hasProducts) {
    return `<h1 style="margin:0 0 12px; color:#111827; font-size:28px; font-weight:700; line-height:36px;">${escapeHtml(order.shipping_address.first_name!)}, właśnie odesłaliśmy twój naprawiony sprzęt!</h1>`;
  }
  return `<h1 style="margin:0 0 12px; color:#111827; font-size:28px; font-weight:700; line-height:36px;">${escapeHtml(order.shipping_address.first_name!)}, twoje zamówienie zostało wysłane!</h1>`;
};

export const orderShippedEmailHtml = (props: unknown): string => {
  const { order, storeUrl, trackingNumber, trackingUrl } =
    props as OrderShippedEmailProps;
  const safeTrackingUrl = trackingUrl?.startsWith("https://")
    ? escapeHtml(trackingUrl)
    : undefined;
  const hasProductItems = order.items.some(
    (item) => item.product_collection === PRODUCT_COLLECTION_TITLE,
  );
  const hasServiceItems = order.items.some(
    (item) => item.product_collection === SERVICE_COLLECTION_TITLE,
  );

  const shippingAddress = order.shipping_address;
  const addressLine1 = [shippingAddress?.first_name, shippingAddress?.last_name]
    .filter(Boolean)
    .join(" ")
    .concat(shippingAddress?.company ? ` (${shippingAddress.company})` : "");
  const addressLine2 = [shippingAddress?.address_1, shippingAddress?.address_2]
    .filter(Boolean)
    .join(" ");
  const addressLine3 = [
    [shippingAddress?.postal_code, shippingAddress?.city]
      .filter(Boolean)
      .join(", "),
    shippingAddress?.province,
  ]
    .filter(Boolean)
    .join(", ");

  const shippingMethod = order.shipping_methods?.[0];
  const parcelLockerMetadata = order.metadata;
  const isParcelLocker =
    !!shippingMethod?.name?.includes("Paczkomat") &&
    !!parcelLockerMetadata?.parcel_locker_name &&
    !!parcelLockerMetadata?.parcel_locker_code;

  const serviceShippingSection = hasServiceItems
    ? `<tr>
      <td style="padding:32px 40px 0;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; border-top:1px solid #e5e7eb;"><tr><td style="font-size:1px; line-height:1px;">&nbsp;</td></tr></table>
        <h2 style="margin:32px 0 16px; color:#111827; font-size:22px; font-weight:700; line-height:28px;">Odbiór sprzętu</h2>
        <h3 style="margin:0 0 8px; color:#111827; font-size:15px; font-weight:700; line-height:22px;">Metoda odbioru sprzętu</h3>
        <p style="margin:0; color:#4b5563; font-size:14px; line-height:21px;">Jeśli zamówienie obejmuje produkty i usługę, produkty zostały wysłane razem z naprawionym sprzętem przez wybraną metodę dostawy.</p>
      </td>
    </tr>`
    : "";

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
    <title>Zamówienie wysłane ${escapeHtml(String(order.display_id))}</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f4f6; color:#1f2937; font-family:Rubik, Arial, sans-serif;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent;">
      Twoje zamówienie nr ${escapeHtml(String(order.display_id))} zostało wysłane.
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
              ${setEmailTitle(order, hasProductItems, hasServiceItems)}
              <p style="margin:0; color:#374151; font-size:18px; line-height:28px;">Twoje zamówienie nr <strong>${escapeHtml(String(order.display_id))}</strong> zostało zrealizowane.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:40px 40px 8px;" align="center">
                <h2 style="margin:0 0 16px; color:#111827; font-size:22px; font-weight:700; line-height:28px; text-align:start;">Wybrana metoda dostawy:</h2>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; table-layout:fixed;">
                  <tr>
                    <td width="33.33%" valign="top" style="width:33.33%; padding:0 16px 0 0; color:#6b7280; font-size:14px; line-height:21px; overflow-wrap:break-word; word-wrap:break-word;">
                      <strong style="display:block; margin-bottom:4px; color:#1f2937; font-size:15px;">Adres dostawy</strong>
                      ${escapeHtml(addressLine1)}<br />
                      ${escapeHtml(addressLine2)}<br />
                      ${escapeHtml(addressLine3)}
                    </td>
                    <td width="33.33%" valign="top" style="width:33.33%; padding:0 16px 0 0; color:#6b7280; font-size:14px; line-height:21px; overflow-wrap:break-word; word-wrap:break-word;">
                      <strong style="display:block; margin-bottom:4px; color:#1f2937; font-size:15px;">Kontakt</strong>
                      ${escapeHtml(shippingAddress?.phone ?? "")}<br />
                      ${escapeHtml(order.email)}
                    </td>
                    <td width="33.33%" valign="top" style="width:33.33%; color:#6b7280; font-size:14px; line-height:21px; overflow-wrap:break-word; word-wrap:break-word;">
                      <strong style="display:block; margin-bottom:4px; color:#1f2937; font-size:15px;">Metoda dostawy</strong>
                      ${shippingMethod ? `${escapeHtml(shippingMethod.name)} (${formatMoney(shippingMethod.total)})` : ""}<br />
                      ${isParcelLocker ? `Paczkomat: ${escapeHtml(parcelLockerMetadata!.parcel_locker_name!)}<br />` : ""}
                      ${isParcelLocker ? `Kod paczkomatu: ${escapeHtml(parcelLockerMetadata!.parcel_locker_code!)}` : ""}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 40px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; border-top:1px solid #e5e7eb;"><tr><td style="font-size:1px; line-height:1px;">&nbsp;</td></tr></table>
                <h2 style="margin:32px 0 16px; color:#111827; font-size:22px; font-weight:700; line-height:28px;">Dane wysyłki</h2>
                <h3 style="margin:0 0 8px; color:#111827; font-size:15px; font-weight:700; line-height:22px;">Numer przesyłki</h3>
                <p style="margin:0 0 20px; color:#4b5563; font-size:14px; line-height:21px;">${escapeHtml(trackingNumber ?? "-")}</p>
                <h3 style="margin:0 0 8px; color:#111827; font-size:15px; font-weight:700; line-height:22px;">Link do śledzenia przesyłki</h3>
                <p style="margin:0; color:#4b5563; font-size:14px; line-height:21px;">${escapeHtml(safeTrackingUrl ?? "-")}</p>
              </td>
            </tr>
            ${serviceShippingSection}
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
              <td style="padding:24px 40px 32px;">${renderIconRow(storeUrl)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};
