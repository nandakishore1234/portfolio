import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  adminLogout,
  isAdminLoggedIn,
  listDocuments,
  uploadDocument,
  deleteDocument,
} from "../api/adminApi";

function AdminDashboard() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchDocs = async () => {
    try {
      const data = await listDocuments();
      setDocuments(data);
      setError("");
    } catch {
      setError("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      navigate("/admin/login");
      return;
    }
    fetchDocs();
  }, [navigate]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      await uploadDocument(file);
      await fetchDocs();
      e.target.value = "";
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this document from Qdrant too?")) return;

    try {
      await deleteDocument(id);
      await fetchDocs();
    } catch {
      setError("Delete failed");
    }
  };

  const handleLogout = () => {
    adminLogout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Upload & manage RAG documents</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm border border-gray-300 px-4 py-2 rounded-xl hover:bg-white"
          >
            Logout
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h2 className="font-medium text-gray-900 mb-3">Upload Document</h2>
          <p className="text-sm text-gray-500 mb-4">Accepted: PDF, TXT, DOCX</p>

          <input
            type="file"
            accept=".pdf,.txt,.docx"
            onChange={handleUpload}
            disabled={uploading}
            className="block w-full text-sm text-gray-600"
          />

          {uploading && (
            <p className="text-sm text-gray-500 mt-3">
              Uploading and indexing... (may take a moment on CPU)
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-medium text-gray-900">Documents</h2>
          </div>

          {loading ? (
            <p className="p-6 text-gray-500">Loading...</p>
          ) : documents.length === 0 ? (
            <p className="p-6 text-gray-500">No documents uploaded yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-500">
                <tr>
                  <th className="px-6 py-3">Filename</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Chunks</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id} className="border-t border-gray-100">
                    <td className="px-6 py-4">{doc.filename}</td>
                    <td className="px-6 py-4 uppercase">{doc.file_type}</td>
                    <td className="px-6 py-4">{doc.chunk_count}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;