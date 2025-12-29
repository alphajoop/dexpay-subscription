import { beforeEach, describe, expect, it } from "bun:test";
import { ConfigModule } from "@nestjs/config";
import { Test, TestingModule } from "@nestjs/testing";
import { DexpayService } from "./dexpay.service";

describe("DexpayService", () => {
  let service: DexpayService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot()],
      providers: [DexpayService],
    }).compile();

    service = module.get<DexpayService>(DexpayService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
