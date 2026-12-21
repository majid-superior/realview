import useRestaurant from "../hooks/useRestaurant";
import MenuTable from "../components/MenuTable";
import QRCodeCard from "../components/QRCodeCard";

export default function Home() {
  const { data, error } = useRestaurant();

  if (error) return <p className="p-6 text-red-600">{error.message}</p>;
  if (!data) return <p className="p-6">Loading…</p>;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold">{data.name}</h1>
          <p className="text-gray-600">{data.address}</p>
          <p className="text-gray-600">{data.phone}</p>
        </div>
        <QRCodeCard />
      </header>
      <h2 className="text-xl font-semibold">Menu</h2>
      <MenuTable items={data.menu} />
    </main>
  );
}
