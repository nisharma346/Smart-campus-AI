import { cookies } from "next/headers";

const accessTokenCookie = "smart_campus_access";
const defaultTokenLifetimeSeconds = 30 * 60;

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

function jsonError(detail: string, status: number) {
  return Response.json({ detail }, { status });
}

function backendUrl(path: string) {
  const configuredBase = process.env.API_BASE_URL;
  if (!configuredBase && process.env.NODE_ENV === "production") {
    throw new Error("API_BASE_URL must be configured in production.");
  }
  const base = (configuredBase ?? "http://127.0.0.1:8000/api/v1").replace(
    /\/+$/,
    "",
  );
  return new URL(`${base}/${path}`);
}

function getBackendPath(segments: string[]) {
  if (
    segments.length === 2 &&
    segments[0] === "auth" &&
    ["register", "login", "me"].includes(segments[1])
  ) {
    return `auth/${segments[1]}`;
  }

  if (segments.length === 1 && segments[0] === "items") {
    return "items/";
  }

  if (
    segments.length === 2 &&
    segments[0] === "items" &&
    /^\d+$/.test(segments[1])
  ) {
    return `items/${segments[1]}`;
  }

  if (
    segments.length === 3 &&
    segments[0] === "items" &&
    /^\d+$/.test(segments[1]) &&
    segments[2] === "matches"
  ) {
    return `items/${segments[1]}/matches`;
  }

  return null;
}

async function handle(request: Request, context: RouteContext) {
  const { path } = await context.params;
  const routePath = path.join("/");
  const method = request.method.toUpperCase();

  if (!["GET", "POST"].includes(method)) {
    return jsonError("Method not allowed.", 405);
  }

  const origin = request.headers.get("origin");
  if (method === "POST" && origin && origin !== new URL(request.url).origin) {
    return jsonError("Cross-origin requests are not allowed.", 403);
  }

  if (routePath === "auth/logout" && method === "POST") {
    const cookieStore = await cookies();
    cookieStore.set(accessTokenCookie, "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return Response.json({ authenticated: false });
  }

  const backendPath = getBackendPath(path);
  if (!backendPath) {
    return jsonError("API route not found.", 404);
  }

  const isPublicAuthRoute =
    routePath === "auth/login" || routePath === "auth/register";
  if (
    (routePath === "auth/login" || routePath === "auth/register") &&
    method !== "POST"
  ) {
    return jsonError("Method not allowed.", 405);
  }
  if (
    (routePath === "auth/me" ||
      routePath === "items/" ||
      routePath.startsWith("items/")) &&
    method !== "GET" &&
    !(routePath === "items/" && method === "POST")
  ) {
    return jsonError("Method not allowed.", 405);
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(accessTokenCookie)?.value;
  if (!isPublicAuthRoute && !token) {
    return jsonError("Authentication required.", 401);
  }

  let target: URL;
  try {
    target = backendUrl(backendPath);
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Backend API configuration is invalid.",
      500,
    );
  }
  if (routePath === "items/") {
    const statusFilter = new URL(request.url).searchParams.get("status_filter");
    if (statusFilter) {
      target.searchParams.set("status_filter", statusFilter);
    }
  }

  const headers = new Headers({ Accept: "application/json" });
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  let body: string | undefined;
  if (method === "POST" && routePath !== "auth/logout") {
    body = await request.text();
    headers.set("Content-Type", "application/json");
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method,
      headers,
      body,
      cache: "no-store",
      redirect: "manual",
    });
  } catch (error) {
    console.error("Smart Campus API request failed.", error);
    return jsonError("The backend service is unavailable. Please try again.", 502);
  }

  const responseBody = await upstream.text();
  if (routePath === "auth/login" && upstream.ok) {
    let payload: unknown;
    try {
      payload = JSON.parse(responseBody);
    } catch {
      return jsonError("The authentication service returned an invalid response.", 502);
    }
    if (
      typeof payload !== "object" ||
      payload === null ||
      !("access_token" in payload) ||
      typeof payload.access_token !== "string" ||
      payload.access_token.length === 0
    ) {
      return jsonError("The authentication service did not return an access token.", 502);
    }

    const configuredLifetime = Number(
      process.env.AUTH_COOKIE_MAX_AGE_SECONDS ?? defaultTokenLifetimeSeconds,
    );
    if (!Number.isInteger(configuredLifetime) || configuredLifetime <= 0) {
      return jsonError("AUTH_COOKIE_MAX_AGE_SECONDS must be a positive integer.", 500);
    }

    cookieStore.set(accessTokenCookie, payload.access_token, {
      httpOnly: true,
      maxAge: configuredLifetime,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return Response.json({ authenticated: true });
  }

  if (upstream.status === 401 && !isPublicAuthRoute) {
    cookieStore.set(accessTokenCookie, "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  return new Response(responseBody || null, {
    status: upstream.status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type":
        upstream.headers.get("content-type") ?? "application/json",
    },
  });
}

export async function GET(request: Request, context: RouteContext) {
  return handle(request, context);
}

export async function POST(request: Request, context: RouteContext) {
  return handle(request, context);
}
