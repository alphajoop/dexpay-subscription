import { beforeEach, describe, expect, it } from "bun:test";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import {
  Subscription,
  SubscriptionSchema,
} from "../subscriptions/schemas/subscription.schema";
import { SubscriptionsService } from "../subscriptions/subscriptions.service";
import { WebhooksService } from "./webhooks.service";

describe("WebhooksService", () => {
  let service: WebhooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRootAsync({
          useFactory: () => ({ uri: "mongodb://localhost:27017/test" }),
        }),
        MongooseModule.forFeature([
          { name: Subscription.name, schema: SubscriptionSchema },
        ]),
      ],
      providers: [WebhooksService, SubscriptionsService],
    }).compile();

    service = module.get<WebhooksService>(WebhooksService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
