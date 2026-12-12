
const http = require("http");

const nombre = "🐉 TWO DRAGÓN BOT";

// Dueño principal configurado en Render
const OWNER = process.env.OWNER_NUMBER || "";

let admins = [];

const comandos = {
  "!ayuda": () => `
🐉 TWO DRAGÓN

!ayuda
!reglas
!chiste
!admins
!owner
!addadmin NUMERO
!deladmin NUMERO
`,

  "!reglas": () => `
📜 REGLAS TWO DRAGÓN
1. Respeta a todos.
2. No spam.
3. No insultos.
4. Respeta a los administradores.
`,

  "!chiste": () =>
    "😂 ¿Qué hace un dragón en internet? ¡Navega por la red!",

  "!admins": () =>
    admins.length
      ? "🛡️ Administradores:\n" + admins.join("\n")
      : "No hay administradores secundarios.",

  "!owner": () => "👑 El dueño principal es TWO DRAGÓN."
};

function responder(mensaje, usuario) {
  const partes = mensaje.trim().split(/\s+/);
  const comando = partes[0].toLowerCase();

  if (comando === "!addadmin") {
    if (usuario !== OWNER) return "⛔ Solo el dueño puede usar este comando.";

    const numero = partes[1];
    if (!numero) return "Usa: !addadmin NUMERO";

    if (!admins.includes(numero)) admins.push(numero);
    return "✅ Administrador agregado.";
  }

  if (comando === "!deladmin") {
    if (usuario !== OWNER) return "⛔ Solo el dueño puede usar este comando.";

    const numero = partes[1];
    if (!numero) return "Usa: !deladmin NUMERO";

    admins = admins.filter(a => a !== numero);
    return "✅ Administrador eliminado.";
  }

  const esAdmin = usuario === OWNER || admins.includes(usuario);

  if (!esAdmin) return "⛔ No tienes permiso para usar comandos.";

  return comandos[comando]
    ? comandos[comando]()
    : "🐉 Escribe !ayuda para ver los comandos.";
}

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    return res.end(nombre + " está funcionando.");
  }

  if (url.pathname === "/prueba") {
    const mensaje = url.searchParams.get("mensaje") || "!ayuda";
    const usuario = url.searchParams.get("usuario") || "";

    const respuesta = responder(mensaje, usuario);

    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    return res.end(respuesta);
  }

  res.writeHead(404);
  res.end("No encontrado");
});
  res.end(nombre + " está funcionando.");
});

const puerto = process.env.PORT || 3000;

servidor.listen(puerto, () => {
  console.log(nombre + " está activo en el puerto " + puerto);
  console.log("Dueño principal configurado:", OWNER ? "Sí" : "No");
});
