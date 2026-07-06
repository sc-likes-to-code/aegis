const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Set JSON Content-Type as default
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Append Bearer JWT Token if available
  const accessToken = typeof window !== "undefined" ? localStorage.getItem("aegis_access_token") : null;
  if (accessToken && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Handle Token Refresh logic on 401 Unauthorized
  if (response.status === 401 && endpoint !== "/auth/login" && endpoint !== "/auth/refresh") {
    const refreshToken = typeof window !== "undefined" ? localStorage.getItem("aegis_refresh_token") : null;
    if (refreshToken) {
      try {
        const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });

        if (refreshResponse.ok) {
          const data = await refreshResponse.json();
          localStorage.setItem("aegis_access_token", data.access_token);
          
          // Re-issue request with new token
          headers["Authorization"] = `Bearer ${data.access_token}`;
          const retryResponse = await fetch(url, { ...options, headers });
          if (!retryResponse.ok) {
            const errData = await retryResponse.json();
            throw new Error(errData.detail || "Request failed after token refresh");
          }
          return retryResponse.json() as Promise<T>;
        }
      } catch (err) {
        // Clear tokens if refresh fails, forcing logout
        localStorage.removeItem("aegis_access_token");
        localStorage.removeItem("aegis_refresh_token");
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }
    }
  }

  if (!response.ok) {
    let errorDetail = "Server error occurred.";
    try {
      const errData = await response.json();
      errorDetail = errData.detail || errorDetail;
    } catch (_) {
      // Fallback if response is not JSON
    }
    throw new Error(errorDetail);
  }

  // Handle empty responses
  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "GET" }),
  
  post: <T>(endpoint: string, body?: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    }),
  
  put: <T>(endpoint: string, body?: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    }),
  
  delete: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};
