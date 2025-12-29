import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { DexpayModule } from "./dexpay/dexpay.module";
import { PlansModule } from "./plans/plans.module";
import { SubscriptionsModule } from "./subscriptions/subscriptions.module";
import { WebhooksModule } from "./webhooks/webhooks.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => ({
        uri: process.env.MONGODB_URI || "mongodb://localhost:27017/default",
      }),
      inject: [],
    }),
    DexpayModule,
    PlansModule,
    SubscriptionsModule,
    WebhooksModule,
  ],
})
export class AppModule {}
