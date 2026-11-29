import { Test } from '@nestjs/testing';
import { SaludController } from './salud.controller.js';

describe('SaludController', () => {
  it('responde estado ok', async () => {
    const modulo = await Test.createTestingModule({
      controllers: [SaludController],
    }).compile();

    const respuesta = modulo.get(SaludController).obtener();

    expect(respuesta.estado).toBe('ok');
    expect(respuesta.servicio).toBe('api');
  });
});
