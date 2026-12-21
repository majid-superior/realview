import { Link } from "react-router-dom";
import useRestaurant from "../hooks/useRestaurant";

export default function Menu() {
  const { data, error } = useRestaurant();
  if (error) return <p className="p-4 text-red-600">{error.message}</p>;
  if (!data) return <p className="p-4">Loading…</p>;

  return (
    <main className="mx-auto max-w-md p-4">
      <h1 className="mb-4 text-2xl font-bold">{data.name} Menu</h1>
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
                <p className="text-sm text-blue-600">Tap to view in AR</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
