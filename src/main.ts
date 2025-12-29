import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://localhost:3000",
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle("DEXPAY Subscription Platform API")
    .setDescription("API pour la gestion des abonnements SaaS avec DEXPAY")
    .setVersion("1.0")
    .addTag("subscriptions")
    .addTag("plans")
    .addTag("webhooks")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  await app.listen(process.env.PORT || 3001);
  console.log(`🚀 API running on http://localhost:${process.env.PORT || 3001}`);
  console.log(
    `📚 Swagger docs on http://localhost:${process.env.PORT || 3001}/api/docs`,
  );
}

void bootstrap();
