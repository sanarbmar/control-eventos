# Control de eventos

Sistema propio de control de acceso a eventos con QR. Sirve para cualquier evento y cliente (multiempresa), de 50 a 10.000 asistentes.

Qué hará cuando el MVP esté listo:

- Cargar la lista de asistentes desde un Excel de cédulas.
- Generar un QR firmado por persona y enviarlo por correo y WhatsApp.
- Escanear el QR en la puerta, incluso sin internet, y bloquear dobles ingresos.
- Registrar a quien llega sin QR, por cédula o por nombre.
- Mostrar el aforo en vivo: adentro ahora, ingresos por minuto, por puerta y por categoría.

El diseño completo está en el [documento de diseño](https://claude.ai/artifact/5ghBo3LdazNVA5AtS1LYEm). En `docs/` hay un resumen técnico para quien trabaje en el código.

## Estado actual: etapa 0

Este repositorio tiene el esqueleto: las tres aplicaciones arrancan, las pruebas automáticas corren en cada cambio y la base de datos local se levanta con un comando. Todavía no hay funciones de negocio. Ver [docs/etapas.md](docs/etapas.md).

## Cómo está organizado

```
control-eventos/
├── apps/
│   ├── api/          API en NestJS: reglas del negocio, base de datos, tiempo real
│   ├── panel/        Panel web en Next.js: eventos, carga de Excel, aforo en vivo
│   └── puerta/       App de puerta en Expo (Android/iOS): escaneo y registro manual
├── packages/
│   └── compartido/   Tipos y reglas que las tres aplicaciones entienden igual
├── docs/             Arquitectura, modelo de datos, decisiones y etapas
├── docker-compose.yml  PostgreSQL para desarrollo local
└── .github/workflows/  Pruebas automáticas en GitHub
```

Todo está en TypeScript, para que una sola persona pueda mantener las tres piezas con un solo lenguaje.

## Requisitos

- Node.js 22 o superior (`.nvmrc` indica la versión).
- pnpm 10 (`corepack enable` lo activa con la versión correcta).
- Docker, para la base de datos local.
- Para probar la app de puerta en un celular: la app Expo Go, o un emulador de Android.

## Primeros pasos

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm db:arrancar        # levanta PostgreSQL en Docker
```

Luego, cada pieza en su propia terminal:

| Comando           | Qué hace                                                           |
| ----------------- | ------------------------------------------------------------------ |
| `pnpm dev:api`    | API en http://localhost:3001 (prueba: http://localhost:3001/salud) |
| `pnpm dev:panel`  | Panel en http://localhost:3000                                     |
| `pnpm dev:puerta` | App de puerta; escanea el QR que aparece con Expo Go               |

## Verificar cambios

```bash
pnpm verificar
```

Revisa formato, tipos, lint, pruebas y compilación de todo el repositorio. Es lo mismo que corre GitHub en cada pull request. Por partes: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`. Para arreglar el formato: `pnpm formato`.

## Cómo trabajamos

- Pasos pequeños: cada cambio va en una rama y un pull request que Santiago revisa antes de unir a `main`.
- Cada función nueva trae sus pruebas automáticas.
- Los datos personales de los asistentes (cédulas, correos, celulares) nunca se suben al repositorio, ni siquiera de prueba: se usan datos inventados. Ley 1581 de 2012.
- El archivo `.env` con claves nunca se sube; solo `.env.example`.
