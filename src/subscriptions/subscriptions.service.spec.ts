import { beforeEach, describe, expect, it } from "bun:test";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { DexpayService } from "../dexpay/dexpay.service";
import { PlansService } from "../plans/plans.service";
import {
  Subscription,
  SubscriptionSchema,
} from "./schemas/subscription.schema";
import { SubscriptionsService } from "./subscriptions.service";

describe("SubscriptionsService", () => {
  let service: SubscriptionsService;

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
      providers: [SubscriptionsService, DexpayService, PlansService],
    }).compile();

    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
