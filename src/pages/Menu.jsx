import { Link } from "react-router-dom";
import useRestaurant from "../hooks/useRestaurant";
import SiteHeader from "../components/SiteHeader";

export default function Menu() {
  const { data, error } = useRestaurant();
  if (error) return <p className="p-4 text-brand-600">{error.message}</p>;
  if (!data) return <p className="p-4">Loading…</p>;

  return (
    <main className="mx-auto max-w-md p-4">
      <SiteHeader name={data.name} address={data.address} phone={data.phone}>
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-full border border-brand-600 px-4 py-2 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
        >
          ← Back to home
        </Link>
      </SiteHeader>
      <h2 className="mb-4 mt-4 text-2xl font-bold text-brand-700">Menu</h2>
      <ul className="space-y-3">
        {data.menu.map((item) => (
          <li key={item.id}>
            <Link
              to={`/menu/${item.id}`}
              className="flex items-center gap-4 rounded-xl bg-white p-3 shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-20 rounded object-cover"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-brand-600">Tap to view in AR</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
