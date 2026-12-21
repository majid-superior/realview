import { useEffect, useState } from "react";

export default function useRestaurant() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/restaurant.json")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load restaurant data");
        return res.json();
      })
      .then(setData)
      .catch(setError);
  }, []);

  return { data, error };
}
