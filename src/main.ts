import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import compression from 'compression';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(compression()); // ✅ Compress responses
  app.enableCors();       // ✅ Allow frontend (Next.js) to access API

  await app.listen(3000);
}
bootstrap();
