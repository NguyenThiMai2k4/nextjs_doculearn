'use client';

import { useRef, useState } from 'react';
import { Toast, ToastContainer, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function HomePage() {
    const [file, setFile] = useState<File | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number>(0);
    const [isUploading, setIsUploading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) {
            setFile(droppedFile);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleUpload = async () => {
        if (!file) return;
        setIsUploading(true);

        for (let i = 1; i <= 100; i++) {
            await new Promise((r) => setTimeout(r, 20));
            setUploadProgress(i);
        }

        setTimeout(() => {
            setShowToast(true);
            setFile(null);
            setUploadProgress(0);
            setIsUploading(false);
            setUploadedFile(file);
            setFile(null);
        }, 500);
    };

    return (
        <div className="flex flex-col items-center p-10 min-h-screen bg-gray-50 text-center">
            <h1 className="text-3xl font-bold mb-6">📤 Upload File to DocuLearn</h1>

            {!uploadedFile && (
                <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-md border border-blue-300">

                    <div
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        className={`border-2 border-dashed p-10 rounded-lg transition-all ${isDragging ? 'border-blue-700 bg-blue-100' : 'border-blue-400 bg-blue-50'
                            }`}
                    >
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            ref={fileInputRef}
                            className="hidden"
                        />

                        <p className="text-lg font-semibold mb-4">
                            {isDragging ? '📥 Drop file here...' :
                                <>
                                    <strong>Drag & Drop files here</strong>
                                    <br />
                                    <br />
                                    <span className="text-gray-400">or</span>
                                </>

                            }
                        </p>

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Browse my files
                        </button>

                        {file && (
                            <div className="mt-4 text-sm text-gray-700">
                                📄 <strong>{file.name}</strong> ({(file.size / (1024 * 1024)).toFixed(1)} MB)
                            </div>
                        )}

                        {isUploading && (
                            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                                    style={{ width: `${uploadProgress}%` }}
                                ></div>
                            </div>
                        )}

                        {file && !isUploading && (
                            <button
                                className="mt-5 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                onClick={handleUpload}
                            >
                                Upload
                            </button>
                        )}
                    </div>


                    <p className="text-sm text-gray-500 mt-4">Supported files: .pdf, .doc, .docx</p>
                </div>
            )}

            {uploadedFile && (
                <div className="mt-6 text-left text-gray-700 font-mono text-sm bg-white p-4 rounded-lg shadow-inner border border-gray-300">
                    🗃️<strong>{uploadedFile.name.toString()}</strong> ({(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB)
                    <ul className="ml-6 list-disc">
                        <li>📑<Button variant="link">Summary</Button></li>
                        <li>❓<Button variant="link">Q&A</Button></li>
                    </ul>
                </div>
            )}

            {/* Toast thông báo */}
            <ToastContainer position="top-end" className="p-3">
                <Toast
                    onClose={() => setShowToast(false)}
                    show={showToast}
                    delay={3000}
                    autohide
                    bg="success"
                >
                    <Toast.Header>
                        <strong className="me-auto">Thông báo</strong>
                    </Toast.Header>
                    <Toast.Body className="text-white">✅ File uploaded successfully!</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
}
