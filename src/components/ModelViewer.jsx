// import "@google/model-viewer";

// export default function ModelViewer({ item }) {
//   return (
//     <model-viewer
//       src={item.model}
//       ios-src={item.modelIos}
//       alt={item.name}
//       ar
//       ar-modes="scene-viewer webxr quick-look"
//       camera-controls
//       auto-rotate
//       shadow-intensity="1"
//       style={{ width: "100%", height: "70vh", background: "#f3f4f6" }}
//     >
//       <button
//         slot="ar-button"
//         className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-white"
//       >
//         View in your space
//       </button>
//     </model-viewer>
//   );
// }

// import { useEffect, useRef, useState } from "react";
// import "@google/model-viewer";

// export default function ModelViewer({ item }) {
//   const ref = useRef(null);
//   const [status, setStatus] = useState("Loading model…");

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const onLoad = () =>
//       setStatus(
//         el.canActivateAR
//           ? "AR is available"
//           : "AR is NOT supported on this device/browser",
//       );
//     const onError = () =>
//       setStatus("Model failed to load. Check the file path.");
//     el.addEventListener("load", onLoad);
//     el.addEventListener("error", onError);
//     return () => {
//       el.removeEventListener("load", onLoad);
//       el.removeEventListener("error", onError);
//     };
//   }, []);

//   return (
//     <div>
//       <model-viewer
//         ref={ref}
//         src={item.model}
//         ios-src={item.modelIos}
//         alt={item.name}
//         ar
//         ar-modes="scene-viewer webxr quick-look"
//         ar-placement="floor"
//         camera-controls
//         auto-rotate
//         shadow-intensity="1"
//         style={{ width: "100%", height: "65vh", background: "#f3f4f6" }}
//       >
//         <button
//           slot="ar-button"
//           className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-white"
//         >
//           View in your space
//         </button>
//       </model-viewer>
//       <p className="mt-2 text-center text-sm text-gray-600">{status}</p>
//     </div>
//   );
// }

import "@google/model-viewer";

export default function ModelViewer({ item }) {
  return (
    <div>
      <model-viewer
        src={item.model}
        ios-src={item.modelIos}
        alt={item.name}
        ar
        ar-modes="scene-viewer webxr quick-look"
        ar-placement="floor"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        style={{ width: "100%", height: "65vh", background: "#f3f4f6" }}
      >
        <button
          slot="ar-button"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-white"
        >
          View in your space
        </button>
      </model-viewer>

      <p className="mt-2 text-center text-sm text-gray-500">
        Tap "View in your space" to place this dish on your table. AR needs a
        phone that supports it (most recent iPhones and Android phones). You can
        always rotate and zoom the 3D model above.
      </p>
    </div>
  );
}
