import { useState } from "react";

import api from "../services/api";

export default function useUpload() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [uploadedModel, setUploadedModel] = useState(null);

    async function uploadModel(file) {
        if (!file) return null;

        const formData = new FormData();
        formData.append("model", file);

        setLoading(true);
        setError("");

        try {
            const response = await api.post("/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setUploadedModel(response.data);
            return response.data;
        } catch (requestError) {
            const message = requestError?.response?.data?.message || "Upload failed";
            setError(message);
            throw requestError;
        } finally {
            setLoading(false);
        }
    }

    return {
        loading,
        error,
        uploadedModel,
        uploadModel,
        setUploadedModel,
    };
}