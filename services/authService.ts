const API = "http://localhost:8080/auth";

export async function login(email: string) {
  const res = await fetch(`${API}/login?email=${email}`, {
    method: "POST",
  });
  return res.json();
}

export async function logout() {
  await fetch(`${API}/logout`, { method: "POST" });
}
