import DexPay from "@dexchangepay/node";
import { Injectable, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class DexpayService implements OnModuleInit {
  private client!: DexPay;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const apiKey = this.configService.get<string>("DEXPAY_API_KEY");
    const apiSecret = this.configService.get<string>("DEXPAY_API_SECRET");

    if (!apiKey || !apiSecret) {
      throw new Error(
        "DEXPAY_API_KEY and DEXPAY_API_SECRET must be configured",
      );
    }

    this.client = new DexPay({
      apiKey,
      apiSecret,
      sandbox: this.configService.get<string>("DEXPAY_SANDBOX") === "true",
    });
  }

  getClient(): DexPay {
    return this.client;
  }
}
