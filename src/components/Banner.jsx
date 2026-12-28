import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Promotional banner for the home page.
// The banner is only rendered when /data/images/banner.jpg exists.
const BANNER_IMAGE = "/data/images/banner.jpg";

export default function Banner() {
  const [hasImage, setHasImage] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setHasImage(true);
    };
    img.onerror = () => {
      if (active) setHasImage(false);
    };
    img.src = BANNER_IMAGE;

    return () => {
      active = false;
    };
  }, []);

  if (!hasImage) return null;

  return (
    <section
      className="relative overflow-hidden rounded-2xl bg-cream-100 px-6 py-12 text-center shadow sm:py-16"
      style={{
        backgroundImage: `url("${BANNER_IMAGE}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="my-4 flex items-center justify-center gap-3 text-bronze-500">
        <span className="h-px w-16 bg-bronze-500/60" />
        <span className="h-px w-16 bg-bronze-500/60" />
      </div>
    </section>
  );
}
