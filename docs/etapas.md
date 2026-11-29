# Etapas del proyecto

Resumen del plan del [documento de diseño](https://claude.ai/artifact/5ghBo3LdazNVA5AtS1LYEm). No hay fecha límite: cada etapa empieza cuando la anterior cumple su criterio.

| Etapa          | Qué incluye                                                                               | Criterio para pasar          |
| -------------- | ----------------------------------------------------------------------------------------- | ---------------------------- |
| 0. Definición  | Repositorio y herramientas, requisitos y datos, diseño de pantallas, compra de 2 lectores | Diseño aprobado              |
| 1. MVP         | Los módulos del MVP, app de puerta sin internet, pruebas de carga                         | Prueba con 10.000 asistentes |
| 2. Piloto      | Evento real con lista impresa de respaldo                                                 | Piloto sin incidentes        |
| 3. Crecimiento | Escarapelas, kiosco, zonas, autorregistro; luego agenda y votación                        |                              |

## Etapa 0: qué quedó y qué falta

Hecho en el repositorio:

- [x] Estructura del monorepo: `apps/api`, `apps/panel`, `apps/puerta`, `packages/compartido`.
- [x] Las tres aplicaciones compilan y arrancan con una pantalla o respuesta mínima.
- [x] API con el punto de verificación `GET /salud`.
- [x] PostgreSQL local con Docker (`pnpm db:arrancar`).
- [x] Pruebas automáticas en GitHub en cada pull request (formato, tipos, lint, pruebas, compilación).
- [x] Documentación base: arquitectura, modelo de datos inicial y decisiones.

Falta para cerrar la etapa 0 (trabajo de definición, no de código):

- [ ] Requisitos y datos: columnas exactas del Excel que entregan los clientes, categorías por defecto, reglas de reingreso y acompañantes. Ideal: un Excel real con los datos personales borrados, como muestra.
- [ ] Diseño de pantallas: puerta (escaneo, resultado verde/amarillo/rojo, registro manual), panel (eventos, carga de Excel, aforo en vivo).
- [ ] Decidir si un cliente podrá entrar al panel a ver su aforo (pendiente del documento de diseño).
- [ ] Comprar 2 lectores 2D para pruebas (por ejemplo Zebra DS2208 o Honeywell 1450g).

## Etapa 1: orden sugerido de trabajo

Cada punto es uno o varios pull requests pequeños:

1. Base de datos: esquema inicial (organizaciones, eventos, categorías, asistentes) con migraciones y aislamiento por organización.
2. Usuarios, inicio de sesión y roles.
3. Eventos y puntos de control desde el panel.
4. Carga de asistentes desde Excel o CSV, con validación antes de guardar.
5. Credenciales: QR firmado (Ed25519) y su verificación en `packages/compartido`.
6. App de puerta: descarga de la lista, escaneo, validaciones y cola sin internet.
7. Registro de ingresos, sincronización y anti-duplicados.
8. Aforo en vivo y reportes.
9. Envío del QR por correo y WhatsApp.
10. Nodo local y prueba de carga.
