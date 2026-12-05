// Sesión en el admin para los scripts de importación: pide correo y contraseña en pantalla
// (o los toma de ADMIN_EMAIL / ADMIN_PASSWORD) y devuelve call(path, init), un fetch con la cookie.
// ADMIN_URL por defecto: https://admin.mascontractors.com

export const ADMIN_URL = (process.env.ADMIN_URL || "https://admin.mascontractors.com").replace(/\/$/, "");

// Lo que no venga en variables de entorno se pregunta en pantalla (la contraseña sin mostrarse).
let pending = ""; // lo que llegó de más (p. ej. con datos por tubería)
export function ask(question, hidden = false) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    let value = "";
    const stdin = process.stdin;
    if (stdin.isTTY) stdin.setRawMode(true);
    stdin.setEncoding("utf8");
    const onData = (chunk) => {
      for (let i = 0; i < chunk.length; i++) {
        const ch = chunk[i];
        if (ch === "\r" || ch === "\n") {
          stdin.off("data", onData); stdin.off("end", onEnd); if (stdin.isTTY) stdin.setRawMode(false); stdin.pause();
          pending = chunk.slice(i + 1).replace(/^\n/, "");
          process.stdout.write("\n"); return resolve(value.trim());
        }
        if (ch === "\u0003") process.exit(130);
        if (ch === "\u0008" || ch === "\u007f") { if (value) { value = value.slice(0, -1); if (!hidden) process.stdout.write("\b \b"); } continue; }
        value += ch; process.stdout.write(hidden ? "*" : ch);
      }
    };
    const onEnd = () => { process.stdout.write("\n"); resolve(value.trim()); };
    stdin.on("data", onData);
    stdin.on("end", onEnd);
    if (pending) { const p = pending; pending = ""; onData(p); }
    stdin.resume();
  });
}

export async function login() {
  const email = process.env.ADMIN_EMAIL || await ask("Correo del admin: ");
  const password = process.env.ADMIN_PASSWORD || await ask("Contraseña del admin: ", true);
  if (!email || !password) { console.error("Faltan el correo o la contraseña."); process.exit(2); }
  const res = await fetch(`${ADMIN_URL}/api/auth/login`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, password }),
  });
  if (!res.ok) { console.error("Login falló:", res.status); process.exit(1); }
  const cookie = res.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  return (path, init = {}) => fetch(`${ADMIN_URL}${path}`, { ...init, headers: { ...(init.headers ?? {}), cookie } });
}
