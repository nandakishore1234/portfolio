import { API_BASE_URL } from "../config/api";

function getToken() {
  return localStorage.getItem("admin_token");
}

export function isAdminLoggedIn() {
  return !!getToken();
}

export function adminLogout() {
  localStorage.removeItem("admin_token");
}

export async function adminLogin(username, password) {
  const res = await fetch(`${API_BASE_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    throw new Error("Invalid username or password");
  }

  const data = await res.json();
  localStorage.setItem("admin_token", data.access_token);
  return data;
}

export async function listDocuments() {
  const res = await fetch(`${API_BASE_URL}/admin/documents`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  if (!res.ok) {
    throw new Error("Failed to load documents");
  }

  return res.json();
}

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE_URL}/admin/documents`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Upload failed");
  }

  return res.json();
}

export async function deleteDocument(id) {
  const res = await fetch(`${API_BASE_URL}/admin/documents/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  if (!res.ok) {
    throw new Error("Delete failed");
  }

  return res.json();
}