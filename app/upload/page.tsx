"use client";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    setFiles(selected);
  };

  const uploadFiles = async () => {
    if (files.length === 0) {
      setMessage("Please select at least one document.");
      return;
    }

    setLoading(true);
    setMessage("");

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      const res = await axios.post(
        "http://localhost:8000/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setMessage("Documents uploaded successfully!");
    } catch (err) {
      setMessage("Upload failed. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">Upload Project Documents</h1>

      
      <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-lg">
        <input
          type="file"
          multiple
          onChange={handleFileSelect}
          className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50"
        />

    
        {files.length > 0 && (
          <div className="mt-4">
            <h2 className="font-semibold mb-2">Selected Files:</h2>
            <ul className="space-y-1 text-gray-700">
              {files.map((file, idx) => (
                <li
                  key={idx}
                  className="px-3 py-2 bg-gray-200 rounded-md text-sm"
                >
                  📄 {file.name}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={uploadFiles}
          disabled={loading}
          className="w-full mt-6 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? "Uploading..." : "Upload Files"}
        </button>

 
        {loading && (
          <div className="flex justify-center mt-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}


        {message && (
          <p className="mt-4 text-center text-green-600 font-medium">
            {message}
          </p>
        )}

  
        <button
          onClick={() => router.push("/chat")}
          className="w-full mt-6 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
        >
          Proceed to Chat →
        </button>
      </div>
    </div>
  );
}
