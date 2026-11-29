import { describe, expect, it } from 'vitest';
import { ROLES, TIPOS_INGRESO, esRol } from './index.js';

describe('compartido', () => {
  it('define los tres roles del diseño', () => {
    expect(ROLES).toHaveLength(3);
    expect(esRol('operador_puerta')).toBe(true);
    expect(esRol('invitado')).toBe(false);
  });

  it('un ingreso puede ser entrada, salida o reingreso', () => {
    expect(TIPOS_INGRESO).toEqual(['entrada', 'salida', 'reingreso']);
  });
});
