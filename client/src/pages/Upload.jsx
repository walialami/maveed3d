import DropZone from "../components/DropZone";
import Header from "../components/Header";

export default function Upload() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(180deg,_#030712_0%,_#020617_100%)] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col justify-center gap-8">
        <Header
          eyebrow="3D viewer"
          title="Upload a model to generate a live viewer"
          subtitle="Drop a GLB file below and open it instantly in the interactive canvas."
        />
        <div className="flex justify-center">
          <DropZone />
        </div>
      </div>
    </main>
  );
}