import { useEffect, useState } from "react";

import api from "../services/api";

export default function useModel(modelId) {
    const [modelSrc, setModelSrc] = useState("");
    const [loading, setLoading] = useState(Boolean(modelId));
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function resolveModel() {
            if (!modelId) {
                setModelSrc("");
                setLoading(false);
                setError("Missing model id");
                return;
            }

            setLoading(true);
            setError("");

            try {
                await api.head(`/model/${modelId}`);

                if (!active) return;

                setModelSrc(`${api.defaults.baseURL}/model/${modelId}`);
            } catch (requestError) {
                if (!active) return;

                const message = requestError?.response?.data?.message || "Model not found";
                setError(message);
                setModelSrc("");
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        resolveModel();

        return () => {
            active = false;
        };
    }, [modelId]);

    return {
        modelSrc,
        loading,
        error,
    };
}