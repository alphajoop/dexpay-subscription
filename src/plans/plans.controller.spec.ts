import { beforeEach, describe, expect, it } from "bun:test";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { DexpayService } from "../dexpay/dexpay.service";
import { PlansController } from "./plans.controller";
import { PlansService } from "./plans.service";
import { Plan, PlanSchema } from "./schemas/plan.schema";

describe("PlansController", () => {
  let controller: PlansController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRootAsync({
          useFactory: () => ({ uri: "mongodb://localhost:27017/test" }),
        }),
        MongooseModule.forFeature([{ name: Plan.name, schema: PlanSchema }]),
      ],
      controllers: [PlansController],
      providers: [PlansService, DexpayService],
    }).compile();

    controller = module.get<PlansController>(PlansController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
