# Instrucciones para trabajar en este repositorio

- Idioma: español en documentación, mensajes de commit, pull requests, textos de pantalla y nombres del dominio (evento, asistente, ingreso). El código técnico genérico puede ir en inglés cuando lo exige la librería.
- Santiago es el único desarrollador y revisa cada cambio. Trabajar en pasos pequeños, un pull request por tema, explicado en lenguaje sencillo.
- Antes de dar un cambio por terminado: `pnpm verificar`.
- Cada función nueva trae pruebas automáticas.
- Nunca subir datos personales reales (cédulas, correos, celulares) ni el archivo `.env`.
- El diseño manda: [documento de diseño](https://claude.ai/artifact/5ghBo3LdazNVA5AtS1LYEm) y `docs/`. Si una decisión cambia, actualizar `docs/decisiones.md`.
- Las versiones de NestJS, Next.js y Expo son más nuevas de lo que el modelo conoce: leer el `AGENTS.md` de cada app antes de tocarla.
- Paquetes: `pnpm` desde la raíz. En `apps/puerta`, agregar dependencias con `npx expo install`.
