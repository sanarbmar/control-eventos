# Modelo de datos inicial

Borrador para la etapa 1. Todavía no existe en la base de datos; se crea con migraciones en el primer pull request del MVP. Los nombres pueden cambiar al definir los requisitos.

Todas las tablas llevan `organizacion_id` para aislar los datos de cada cliente.

| Entidad        | Qué guarda                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Organizacion   | El cliente: nombre, estado                                                                                    |
| Usuario        | Persona que usa el sistema: nombre, correo, rol, organización, vencimiento del acceso                         |
| Evento         | Nombre, fecha, lugar, aforo máximo, si permite reingreso                                                      |
| PuntoDeControl | Puerta o zona del evento, con las categorías que deja pasar                                                   |
| Categoria      | VIP, invitado, prensa, staff, proveedor; propias de cada evento                                               |
| Asistente      | Tipo y número de documento, nombres, correo, celular, empresa, categoría, acompañantes, estado                |
| Credencial     | El QR firmado del asistente; se puede anular y reemitir                                                       |
| Dispositivo    | Celular, tablet o terminal registrado para un evento                                                          |
| Ingreso        | Asistente, punto, dispositivo, operador, hora, tipo (entrada, salida, reingreso), origen (qr, cédula, manual) |

Reglas:

- Los ingresos nunca se borran ni se editan. Una corrección es un nuevo registro, así la bitácora es confiable.
- Restricción única en la base: un solo ingreso válido de tipo entrada por asistente y evento, salvo reingreso.
- Un asistente agregado en la puerta queda marcado como "agregado en puerta" para los reportes.

Los valores de tipo, origen, roles y modos ya están definidos en `packages/compartido/src/index.ts`.
