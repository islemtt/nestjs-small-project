import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { RolesGuard } from './guards/role.guards';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS - allow your frontend origin
  app.enableCors({
    origin: 'http://localhost:3001', // Replace with your frontend URL
    credentials: true,               // Allow cookies, auth headers if needed
  });

  // Set global roles guard
  app.useGlobalGuards(new RolesGuard(new Reflector()));

  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
