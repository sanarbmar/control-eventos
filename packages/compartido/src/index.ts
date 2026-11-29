/**
 * Paquete compartido: vocabulario común del sistema.
 *
 * Aquí viven los tipos y reglas que la API, el panel y la app de puerta
 * deben entender igual. En la etapa 0 solo define los nombres básicos del
 * dominio; la lógica (validar QR, decidir un escaneo) llega en el MVP.
 */

export const NOMBRE_SISTEMA = 'control-eventos';

/** Roles de usuario. Ver docs/arquitectura.md. */
export const ROLES = [
  'administrador_plataforma',
  'coordinador_cliente',
  'operador_puerta',
] as const;
export type Rol = (typeof ROLES)[number];

/** Tipo de movimiento registrado en un punto de control. */
export const TIPOS_INGRESO = ['entrada', 'salida', 'reingreso'] as const;
export type TipoIngreso = (typeof TIPOS_INGRESO)[number];

/** Cómo se identificó a la persona en la puerta. */
export const ORIGENES_INGRESO = ['qr', 'cedula', 'manual'] as const;
export type OrigenIngreso = (typeof ORIGENES_INGRESO)[number];

/** Modos de trabajo de la app de puerta. */
export const MODOS_ESCANEO = ['entrada', 'salida', 'solo_validar'] as const;
export type ModoEscaneo = (typeof MODOS_ESCANEO)[number];

/** Resultado que ve el operador: verde pasa, rojo no, amarillo decide el coordinador. */
export const COLORES_RESULTADO = ['verde', 'amarillo', 'rojo'] as const;
export type ColorResultado = (typeof COLORES_RESULTADO)[number];

/** Respuesta del punto de verificación /salud de la API. */
export interface EstadoSalud {
  estado: 'ok';
  servicio: string;
  sistema: string;
  hora: string;
}

/** Indica si un texto es un rol válido del sistema. */
export function esRol(valor: string): valor is Rol {
  return (ROLES as readonly string[]).includes(valor);
}
