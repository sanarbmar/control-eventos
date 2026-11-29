import { Controller, Get } from '@nestjs/common';
import { NOMBRE_SISTEMA, type EstadoSalud } from '@control-eventos/compartido';

/**
 * Punto de verificación: responde si la API está viva.
 * Lo usan las pruebas, el monitoreo y, más adelante, la app de puerta
 * para saber si hay conexión con la nube.
 */
@Controller('salud')
export class SaludController {
  @Get()
  obtener(): EstadoSalud {
    return {
      estado: 'ok',
      servicio: 'api',
      sistema: NOMBRE_SISTEMA,
      hora: new Date().toISOString(),
    };
  }
}
