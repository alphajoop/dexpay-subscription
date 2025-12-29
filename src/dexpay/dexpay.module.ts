import { Global, Module } from "@nestjs/common";
import { DexpayService } from "./dexpay.service";

@Global()
@Module({
  providers: [DexpayService],
  exports: [DexpayService],
})
export class DexpayModule {}
