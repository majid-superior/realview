import { Link } from "react-router-dom";

export default function SiteHeader({ name, address, phone, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-cream-200 pb-4">
      <div>
        <Link
          to="/"
          className="text-3xl font-bold text-brand-700 hover:underline"
        >
          {name}
        </Link>
        {address && <p className="text-bronze-600">{address}</p>}
        {phone && <p className="text-bronze-600">{phone}</p>}
      </div>
      {children}
    </header>
  );
}
