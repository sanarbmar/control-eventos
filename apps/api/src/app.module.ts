import { Module } from '@nestjs/common';
import { SaludModule } from './salud/salud.module.js';

/**
 * Módulo raíz de la API. Cada módulo del MVP (eventos, asistentes,
 * credenciales, ingresos, aforo, organizaciones) se importa aquí.
 */
@Module({
  imports: [SaludModule],
})
export class AppModule {}
