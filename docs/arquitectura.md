# Arquitectura

Resumen técnico del [documento de diseño](https://claude.ai/artifact/5ghBo3LdazNVA5AtS1LYEm). Si algo aquí contradice el documento, manda el documento y se corrige este archivo.

## Piezas

| Pieza         | Carpeta               | Tecnología                            | Para qué                                                      |
| ------------- | --------------------- | ------------------------------------- | ------------------------------------------------------------- |
| API           | `apps/api`            | NestJS, WebSockets (más adelante)     | Reglas del negocio, base de datos, firma de QR, tiempo real   |
| Panel web     | `apps/panel`          | Next.js                               | Administración, carga de Excel, aforo en vivo                 |
| App de puerta | `apps/puerta`         | Expo (React Native), SQLite local     | Escaneo con cámara o lector, registro manual, trabaja sin red |
| Compartido    | `packages/compartido` | TypeScript                            | Tipos y reglas comunes, como verificar un QR                  |
| Base de datos | `docker-compose.yml`  | PostgreSQL                            | Datos de todas las organizaciones, aisladas por filas         |
| Nodo local    | (MVP)                 | La misma API en Docker en un portátil | Respaldo cuando se cae internet en el evento                  |

## La decisión clave: cada puerta decide sola

Cada dispositivo de puerta guarda una copia local de la lista del evento y decide cada escaneo en menos de 300 ms sin consultar la nube. Los ingresos se guardan en una cola local y se sincronizan cuando hay conexión.

Tres niveles de conexión:

1. Con internet: cada ingreso sube a la nube en menos de 1 s y llega a las demás puertas.
2. Sin internet pero con wifi del sitio: las puertas sincronizan con el nodo local, que sube todo cuando vuelve internet.
3. Sin ninguna red: cada puerta sigue sola. Al reconectar gana el ingreso más temprano y el otro queda como alerta de duplicado.

La base de datos tiene la última barrera: una restricción única de "un ingreso válido por asistente".

## El QR

El QR no lleva la cédula. Lleva un texto corto como `EV12.A3F9K2.firma`: código del evento, código del asistente y una firma Ed25519 que solo el servidor puede generar. La puerta verifica la firma con la clave pública, sin internet.

## Validaciones de cada escaneo, en orden

1. Firma válida y del evento correcto. Si no: rojo.
2. Asistente activo. Si no: rojo con el motivo.
3. Categoría habilitada en esta puerta. Si no: amarillo, decide el coordinador.
4. No ha ingresado ya (o se permite reingreso). Si ya entró: rojo con hora y puerta.
5. Aforo disponible. Alerta al 90 % y al 100 %.
6. Verde: nombre, categoría y acompañantes.

## Multiempresa

Cada cliente es una organización. Todas las tablas llevan el identificador de la organización y PostgreSQL aísla los datos con seguridad por filas (row level security).

Roles:

- `administrador_plataforma`: nosotros.
- `coordinador_cliente`: ve y administra los eventos de su organización.
- `operador_puerta`: solo escanea; su acceso vence al terminar el evento.

## Datos personales

Ley 1581 de 2012: autorización de tratamiento en la inscripción, cifrado, acceso por roles y borrado al cierre del evento si se acuerda con el cliente. En el repositorio solo se usan datos inventados.
