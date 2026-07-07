import { useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import CopyButton from "../components/CopyButton";
import Toolbar from "../components/Toolbar";
import ViewerCanvas from "../components/ViewerCanvas";

export default function Viewer() {
  const { id } = useParams();
  const controlsRef = useRef(null);
  const canvasRef = useRef(null);
  const [backgroundColor, setBackgroundColor] = useState("#0a0a0a");
  const [reloadKey, setReloadKey] = useState(0);
  const [station, setStation] = useState(1);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const recorderRef = useRef(null);
  const recordingChunksRef = useRef([]);

  const shareUrl = useMemo(() => window.location.href, [id]);

  function handleZoomIn() {
    controlsRef.current?.dollyIn?.(1.15);
    controlsRef.current?.update?.();
  }

  function handleZoomOut() {
    controlsRef.current?.dollyOut?.(1.15);
    controlsRef.current?.update?.();
  }

  function handleFocusObject() {
    controlsRef.current?.reset?.();
    controlsRef.current?.update?.();
  }

  function handleResetView() {
    controlsRef.current?.reset?.();
    controlsRef.current?.update?.();
  }

  function handleReloadModel() {
    setReloadKey((current) => current + 1);
    controlsRef.current?.reset?.();
    controlsRef.current?.update?.();
  }

  function handleToggleAutoRotate() {
    setAutoRotate((current) => !current);
  }

  async function handleRecord() {
    const canvasElement = canvasRef.current;

    if (!canvasElement) {
      return;
    }

    if (isRecording && recorderRef.current) {
      recorderRef.current.stop();
      return;
    }

    if (!canvasElement.captureStream) {
      console.error("Canvas recording is not supported in this browser.");
      return;
    }

    try {
      const stream = canvasElement.captureStream(30);
      const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      recordingChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordingChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordingChunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `viewer-recording-${Date.now()}.webm`;
        anchor.click();
        URL.revokeObjectURL(url);
        setIsRecording(false);
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Failed to start recording", error);
      setIsRecording(false);
    }
  }

  const modelUrl = `/api/model/${id}?v=${reloadKey}`;

  return (
    <div className="w-screen h-screen bg-zinc-950 flex flex-col">
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900">
        <h1 className="text-white text-2xl font-bold">
          MAVEED 3D SHARE
        </h1>

        <CopyButton text={shareUrl} label="Copy link" className="bg-violet-600 hover:bg-violet-500 px-4 py-2 rounded-lg text-white" />
      </header>

      <div className="px-6 pt-4">
        <Toolbar
          onReload={handleReloadModel}
          onRecord={handleRecord}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFocusObject={handleFocusObject}
          onResetView={handleResetView}
          backgroundColor={backgroundColor}
          onBackgroundColorChange={setBackgroundColor}
          shareUrl={shareUrl}
          station={station}
          onStationChange={setStation}
          autoRotate={autoRotate}
          onToggleAutoRotate={handleToggleAutoRotate}
          isRecording={isRecording}
        />
      </div>

      <div className="flex-1">
        <ViewerCanvas
          modelUrl={modelUrl}
          backgroundColor={backgroundColor}
          controlsRef={controlsRef}
          station={station}
          autoRotate={autoRotate}
          canvasRef={canvasRef}
        />
      </div>
    </div>
  );
}