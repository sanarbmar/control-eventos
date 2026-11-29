# Decisiones

Registro de decisiones del proyecto. Cuando se tome una nueva, se agrega aquí con la fecha.

## 29 de noviembre de 2026 (confirmadas por Santiago)

- Eventos de 50 a 10.000 asistentes. Sin fecha límite: primero desarrollar y probar.
- Santiago es el único desarrollador y trabaja con Claude. Por eso: un solo repositorio, pasos pequeños y pruebas automáticas en cada cambio.
- Sistema para cualquier evento y cliente: multiempresa desde el MVP, con datos aislados por organización.
- El QR se envía por correo y por WhatsApp, ambos desde el MVP, con estado de entrega.
- Hardware con presupuesto abierto: se pilotea con celulares y se compran lectores después del piloto.

## 29 de noviembre de 2026 (etapa 0, técnicas)

- Monorepo con pnpm: `apps/api`, `apps/panel`, `apps/puerta`, `packages/compartido`.
- Versiones de arranque: NestJS 12, Next.js 16, Expo SDK 58, Node.js 22, PostgreSQL 17.
- Pruebas con Vitest en la API y en el paquete compartido.
- Sin servicios de terceros de monitoreo o telemetría por ahora; se quitó el módulo de monitoreo que trae la plantilla de NestJS.

## Pendiente

- Si un cliente podrá entrar al panel a ver su aforo en vivo, o si solo nosotros operamos el sistema. El diseño ya lo permite con el rol `coordinador_cliente`.
- Proveedor de nube, de correo transaccional y de WhatsApp Business.
- Librería de acceso a la base de datos (se decide en el primer pull request del MVP).
