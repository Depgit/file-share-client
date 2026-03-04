import { useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const useUpload = () => {
    const [progress, setProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null); // { token, url, expires_at }

    const uploadFile = async (file) => {
        setIsUploading(true);
        setError(null);
        setProgress(0);

        try {
            // 1. Init Session
            const initRes = await axios.post(`${API_BASE}/upload/init`, {
                filename: file.name,
                mimetype: file.type || 'application/octet-stream',
                file_size: file.size
            });

            const sessionID = initRes.data.session_id;
            const chunkSize = initRes.data.chunk_size_bytes;
            const totalChunks = Math.ceil(file.size / chunkSize);

            for (let i = 0; i < totalChunks; i++) {
                const start = i * chunkSize;
                const end = Math.min(start + chunkSize, file.size);
                const chunk = file.slice(start, end);

                const formData = new FormData();
                formData.append('session_id', sessionID);
                formData.append('chunk_index', i);
                formData.append('data', chunk);

                await axios.post(`${API_BASE}/upload/chunk`, formData);

                // Update visual progress
                setProgress(Math.round(((i + 1) / totalChunks) * 100));
            }

            // 3. Finalize
            const finRes = await axios.post(`${API_BASE}/upload/finalize`, {
                session_id: sessionID,
            });

            setResult(finRes.data);

        } catch (err) {
            console.error(err);
            setError(err.response?.data || err.message || 'Upload failed');
        } finally {
            setIsUploading(false);
        }
    };

    const reset = () => {
        setResult(null);
        setError(null);
        setProgress(0);
    }

    return { uploadFile, isUploading, progress, error, result, reset };
};
