const nombre = "🐉 TWO DRAGÓN BOT";

const comandos = {
  "!ayuda": () => `
🐉 TWO DRAGÓN BOT

!ayuda - Ver comandos
!reglas - Ver reglas
!chiste - Contar un chiste
!juego - Jugar
!bienvenida - Dar bienvenida
!admin - Información de administración
`,

  "!reglas": () => `
📜 REGLAS DE TWO DRAGÓN

1. Respeta a todos.
2. No spam.
3. No insultos.
4. Diviértete.
5. Respeta a los administradores.
`,

  "!chiste": () => "😂 ¿Qué hace un dragón en internet? ¡Navega por la red!",

  "!juego": () => "🎮 ¡Bienvenido al juego de TWO DRAGÓN!",

  "!bienvenida": () => "🐉 ¡Bienvenido a TWO DRAGÓN! 🔥",

  "!admin": () => "👑 Herramientas para administradores."
};

function responder(mensaje) {
  const comando = mensaje.trim().toLowerCase();

  if (comandos[comando]) {
    return comandos[comando]();
  }

  return "🐉 Escribe !ayuda para ver los comandos.";
}

console.log(nombre);
console.log(responder("!ayuda"));
