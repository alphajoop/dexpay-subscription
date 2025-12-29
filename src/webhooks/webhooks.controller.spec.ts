import { beforeEach, describe, expect, it } from "bun:test";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { DexpayService } from "../dexpay/dexpay.service";
import { PlansService } from "../plans/plans.service";
import { Plan, PlanSchema } from "../plans/schemas/plan.schema";
import {
  Subscription,
  SubscriptionSchema,
} from "../subscriptions/schemas/subscription.schema";
import { SubscriptionsService } from "../subscriptions/subscriptions.service";
import { WebhooksController } from "./webhooks.controller";
import { WebhooksService } from "./webhooks.service";

describe("WebhooksController", () => {
  let controller: WebhooksController;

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
        MongooseModule.forFeature([{ name: Plan.name, schema: PlanSchema }]),
      ],
      controllers: [WebhooksController],
      providers: [
        WebhooksService,
        SubscriptionsService,
        DexpayService,
        PlansService,
      ],
    }).compile();

    controller = module.get<WebhooksController>(WebhooksController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
