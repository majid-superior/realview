import { useParams, Link } from "react-router-dom";
import useRestaurant from "../hooks/useRestaurant";
import ModelViewer from "../components/ModelViewer";

export default function ItemAR() {
  const { id } = useParams();
  const { data, error } = useRestaurant();
  if (error) return <p className="p-4 text-red-600">{error.message}</p>;
  if (!data) return <p className="p-4">Loading…</p>;

  const item = data.menu.find((m) => String(m.id) === id);
  if (!item) return <p className="p-4">Item not found.</p>;

  return (
    <main className="mx-auto max-w-md p-4">
      <Link to="/menu" className="text-blue-600">
        ← Back to menu
      </Link>
      <h1 className="my-3 text-2xl font-bold">{item.name}</h1>
      <ModelViewer item={item} />
    </main>
  );
}
