const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const buildHeaders = (token, isJson = true) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  if (isJson) {
    headers["Content-Type"] = "application/json";
  }
  return headers;
};

export const apiRequest = async ({
  path,
  method = "GET",
  token,
  body,
  isFormData = false,
  responseType = "json"
}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: buildHeaders(token, !isFormData),
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const error = await response.json();
      message = error.message || message;
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (responseType === "blob") {
    return response.blob();
  }

  return response.json();
};
