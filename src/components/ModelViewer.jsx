import "@google/model-viewer";

export default function ModelViewer({ item }) {
  return (
    <model-viewer
      src={item.model}
      ios-src={item.modelIos}
      alt={item.name}
      ar
      ar-modes="scene-viewer webxr quick-look"
      camera-controls
      auto-rotate
      shadow-intensity="1"
      style={{ width: "100%", height: "70vh", background: "#f3f4f6" }}
    >
      <button
        slot="ar-button"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-white"
      >
        View in your space
      </button>
    </model-viewer>
  );
}
