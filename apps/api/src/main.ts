import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  const puerto = Number(process.env.API_PUERTO ?? 3001);
  await app.listen(puerto);
  console.log(`API escuchando en http://localhost:${puerto}`);
}
await bootstrap();
