// import { QRCodeSVG } from "qrcode.react";

// // Set VITE_PUBLIC_URL in .env to your deployed HTTPS URL
// const base = import.meta.env.VITE_PUBLIC_URL || window.location.origin;

// export default function QRCodeCard() {
//   return (
//     <div className="inline-flex flex-col items-center rounded-xl bg-white p-4 shadow">
//       <QRCodeSVG value={`${base}/menu`} size={180} />
//       <p className="mt-2 text-sm text-gray-600">Scan to view the menu</p>
//     </div>
//   );
// }

import { QRCodeSVG } from "qrcode.react";

const base = (import.meta.env.VITE_PUBLIC_URL || window.location.origin).trim();
const menuUrl = new URL("/menu", base).href;

export default function QRCodeCard() {
  return (
    <div className="inline-flex flex-col items-center rounded-xl bg-white p-4 shadow">
      <QRCodeSVG value={menuUrl} size={200} level="M" marginSize={4} />
      <p className="mt-2 text-sm text-bronze-600">Scan to view the menu</p>
    </div>
  );
}
