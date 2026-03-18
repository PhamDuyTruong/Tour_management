const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export type TourDto = {
  id: number;
  name: string;
  price: number;
  city: string;
};

export async function fetchTours(token: string | null): Promise<TourDto[]> {
  const url = `${getBaseUrl()}/api/tours`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}

export type LoginResponse = { token: string; username: string };

export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  const url = `${getBaseUrl()}/api/auth/login`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Login failed: ${res.status}`);
  }
  return res.json();
}
