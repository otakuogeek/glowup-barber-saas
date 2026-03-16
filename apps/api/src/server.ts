import app from './app';
import { env } from './config/env';

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║                                           ║
  ║   💈 Servidor API GlowUp                  ║
  ║   Corriendo en http://localhost:${PORT}        ║
  ║   Entorno: ${env.NODE_ENV.padEnd(29)}║
  ║                                           ║
  ╚═══════════════════════════════════════════╝
  `);
});
