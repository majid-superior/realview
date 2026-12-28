import { Link } from "react-router-dom";

export default function MenuTable({ items }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="w-full text-left text-sm">
        <thead className="bg-cream-200 text-bronze-700">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">Name</th>
            <th className="p-3">Image</th>
            <th className="p-3">3D Model URL</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id} className="border-t">
              <td className="p-3">{i + 1}</td>
              <td className="p-3 font-medium">{item.name}</td>
              <td className="p-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded object-cover"
                />
              </td>
              <td className="p-3">
                <Link
                  to={`/menu/${item.id}`}
                  className="text-brand-600 underline break-all"
                >
                  {item.model}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
