// import "@google/model-viewer";

// export default function ModelViewer({ item }) {
//   return (
//     <div>
//       <model-viewer
//         src={item.model}
//         ios-src={item.modelIos}
//         alt={item.name}
//         ar
//         ar-modes="scene-viewer webxr quick-look"
//         ar-placement="floor"
//         camera-controls
//         auto-rotate
//         environment-image={item.environmentImage ?? "neutral"}
//         tone-mapping={item.toneMapping ?? "neutral"}
//         exposure={item.exposure ?? "1.15"}
//         shadow-intensity="1"
//         shadow-softness="1"
//         style={{ width: "100%", height: "65vh", background: "#f3f4f6" }}
//       >
//         <button
//           slot="ar-button"
//           className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-white"
//         >
//           View in your space
//         </button>
//       </model-viewer>

//       <p className="mt-2 text-center text-sm text-bronze-600">
//         Tap "View in your space" to place this dish on your table. AR needs a
//         phone that supports it (most recent iPhones and Android phones). You can
//         always rotate and zoom the 3D model above.
//       </p>
//     </div>
//   );
// }

import "@google/model-viewer";

export default function ModelViewer({ item }) {
  return (
    <div>
      <model-viewer
        key={item.model}
        src={item.model}
        ios-src={item.modelIos}
        alt={item.name}
        ar
        ar-modes="scene-viewer webxr quick-look"
        ar-placement="floor"
        camera-controls
        auto-rotate
        camera-orbit="0deg 72deg auto"
        environment-image={item.environmentImage ?? "/studioLight.hdr"}
        tone-mapping={item.toneMapping ?? "neutral"}
        exposure={item.exposure ?? "1"}
        shadow-intensity="1"
        shadow-softness="1"
        style={{
          width: "100%",
          height: "65vh",
          borderRadius: "16px",
        }}
      >
        <button
          slot="ar-button"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-6 py-3 text-black"
        >
          View in your space
        </button>
      </model-viewer>

      <p className="mt-2 text-center text-sm text-bronze-600">
        Tap "View in your space" to place this dish on your table. AR needs a
        phone that supports it (most recent iPhones and Android phones). You can
        always rotate and zoom the 3D model above.
      </p>
    </div>
  );
}
