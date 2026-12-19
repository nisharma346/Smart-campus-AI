export interface User {
  id: number;
  full_name: string;
  university_email: string;
  role: "student" | "professor" | "staff";
  is_active: boolean;
}

export interface Item {
  id: number;
  title: string;
  description: string;
  category: string;
  status: "lost" | "found";
  location: string;
  image_url: string | null;
  reported_by: number;
  created_at: string;
}

export interface ItemMatch {
  item_id: number;
  title: string;
  category: string;
  location: string;
  status: Item["status"];
  similarity_score: number;
  result: string;
}

export interface ItemMatchesResponse {
  searched_item_id: number;
  searched_item_status: "lost" | "found";
  total_candidates_checked: number;
  matches: ItemMatch[];
}

export interface ItemInput {
  title: string;
  description: string;
  category: string;
  status: "lost" | "found";
  location: string;
  image_url: string | null;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function getErrorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === "object" && payload !== null && "detail" in payload) {
    const detail = payload.detail;
    if (typeof detail === "string") {
      return detail;
    }
    if (Array.isArray(detail)) {
      return detail
        .map((entry) => {
          if (typeof entry === "object" && entry !== null && "msg" in entry) {
            return String(entry.msg);
          }
          return "";
        })
        .filter(Boolean)
        .join(" ");
    }
  }
  return fallback;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    cache: "no-store",
    credentials: "same-origin",
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const responseText = await response.text();
  let payload: unknown;

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      if (!response.ok) {
        throw new ApiError(responseText, response.status);
      }
      throw new ApiError("The server returned an invalid response.", 502);
    }
  }

  if (!response.ok) {
    if (
      response.status === 401 &&
      !path.startsWith("/api/auth/") &&
      typeof window !== "undefined"
    ) {
      window.dispatchEvent(new Event("smart-campus:session-expired"));
    }
    throw new ApiError(
      getErrorMessage(payload, "The request could not be completed."),
      response.status,
    );
  }

  return payload as T;
}

export const api = {
  login: (credentials: {
    university_email: string;
    password: string;
  }) =>
    request<{ authenticated: boolean }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  register: (data: {
    full_name: string;
    university_email: string;
    password: string;
    role: User["role"];
  }) =>
    request<User>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  me: () => request<User>("/api/auth/me"),

  logout: () =>
    request<{ authenticated: false }>("/api/auth/logout", {
      method: "POST",
    }),

  listItems: (status?: Item["status"]) => {
    const query = status ? `?status_filter=${encodeURIComponent(status)}` : "";
    return request<Item[]>(`/api/items${query}`);
  },

  getItem: (id: number) => request<Item>(`/api/items/${id}`),

  createItem: (item: ItemInput) =>
    request<Item>("/api/items", {
      method: "POST",
      body: JSON.stringify(item),
    }),

  getMatches: (id: number) =>
    request<ItemMatchesResponse>(`/api/items/${id}/matches`),
};
