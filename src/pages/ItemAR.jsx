import { useParams, Link } from "react-router-dom";
import useRestaurant from "../hooks/useRestaurant";
import ModelViewer from "../components/ModelViewer";
import SiteHeader from "../components/SiteHeader";

export default function ItemAR() {
  const { id } = useParams();
  const { data, error } = useRestaurant();
  if (error) return <p className="p-4 text-brand-600">{error.message}</p>;
  if (!data) return <p className="p-4">Loading…</p>;

  const item = data.menu.find((m) => String(m.id) === id);
  if (!item) return <p className="p-4">Item not found.</p>;

  return (
    <main className="mx-auto max-w-md p-4">
      <SiteHeader name={data.name} address={data.address} phone={data.phone}>
        <Link
          to="/menu"
          className="inline-flex items-center gap-1 rounded-full border border-brand-600 px-4 py-2 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
        >
          ← Back to menu
        </Link>
      </SiteHeader>
      <h1 className="my-3 text-2xl font-bold text-brand-700">{item.name}</h1>
      <ModelViewer item={item} />
    </main>
  );
}
