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
} from "./schemas/subscription.schema";
import { SubscriptionsController } from "./subscriptions.controller";
import { SubscriptionsService } from "./subscriptions.service";

describe("SubscriptionsController", () => {
  let controller: SubscriptionsController;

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
      controllers: [SubscriptionsController],
      providers: [SubscriptionsService, DexpayService, PlansService],
    }).compile();

    controller = module.get<SubscriptionsController>(SubscriptionsController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
