import useRestaurant from "../hooks/useRestaurant";
import MenuTable from "../components/MenuTable";
import QRCodeCard from "../components/QRCodeCard";
import Banner from "../components/Banner";
import SiteHeader from "../components/SiteHeader";

export default function Home() {
  const { data, error } = useRestaurant();

  if (error) return <p className="p-6 text-brand-600">{error.message}</p>;
  if (!data) return <p className="p-6">Loading…</p>;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <SiteHeader name={data.name} address={data.address} phone={data.phone}>
        <QRCodeCard />
      </SiteHeader>
      <Banner />
      <MenuTable items={data.menu} />
    </main>
  );
}
