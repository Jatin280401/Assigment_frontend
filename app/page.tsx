import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-6">
      <h1 className="text-4xl font-bold">Document Uploading</h1>

      <div className="flex gap-4">
        <Link
          href="/upload"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Upload PDF
        </Link>

        <Link
          href="/chat"
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Chat
        </Link>
      </div>
    </main>
  );
}
