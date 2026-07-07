import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CopyButton from "./CopyButton";

export default function DropZone() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [viewerPath, setViewerPath] = useState("");
  const [progress, setProgress] = useState(0);

  async function upload(file) {
    if (!file) return;

    setFileName(file.name);
    setLoading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("model", file);

    try {
      const res = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (event) => {
          if (event.total) {
            setProgress(Math.round((event.loaded * 100) / event.total));
          }
        },
      });

      const viewerLink = `${window.location.origin}${res.data.url}`;
      setShareLink(viewerLink);
      setViewerPath(res.data.url);

      setTimeout(() => {
        navigate(res.data.url);
      }, 700);

    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,

    accept: {
      "model/gltf-binary": [".glb"],
    },

    onDrop: (files) => {
      upload(files[0]);
    },
  });

  return (
    <div className="w-[700px] rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl p-10">

      <h1 className="text-4xl text-white font-bold text-center">
        MAVEED 3D SHARE
      </h1>

      <p className="text-center text-zinc-400 mt-2">
        Upload your 3D model and instantly generate a shareable link.
      </p>

      <div
        {...getRootProps()}
        className={`mt-8 h-72 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center

        ${
          isDragActive
            ? "border-violet-400 bg-zinc-800"
            : "border-dashed border-violet-600 hover:border-violet-400"
        }`}
      >
        <input {...getInputProps()} />

        <div className="text-6xl mb-4">📦</div>

        <h2 className="text-white text-2xl font-semibold">
          {isDragActive
            ? "Drop your model here"
            : "Drag & Drop a .GLB"}
        </h2>

        <p className="text-zinc-500 mt-2">
          or click to browse
        </p>

        {fileName && (
          <p className="mt-5 text-violet-400">
            {fileName}
          </p>
        )}
      </div>

      {loading && (
        <div className="mt-8">
          <div className="flex justify-between text-white mb-2">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>

          <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-600 transition-all"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>
      )}

      {shareLink && (
        <div className="mt-8">

          <label className="text-zinc-400">
            Share Link
          </label>

          <input
            readOnly
            value={shareLink}
            className="mt-2 w-full p-3 rounded-xl bg-zinc-800 text-white"
          />

          <div className="flex gap-3 mt-4">

            <CopyButton
              text={shareLink}
              label="Copy link"
              copiedLabel="Copied"
              className="flex-1 bg-violet-600 hover:bg-violet-500"
            />

            <button
              onClick={() => navigate(viewerPath)}
              className="flex-1 bg-green-600 hover:bg-green-500 text-white rounded-xl py-3 transition"
            >
              👁 Open Viewer
            </button>

          </div>

        </div>
      )}

    </div>
  );
}