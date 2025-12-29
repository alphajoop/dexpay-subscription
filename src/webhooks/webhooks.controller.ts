import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import {
  ApiExcludeEndpoint,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { WebhooksService } from "./webhooks.service";

interface WebhookEvent {
  type: string;
  data: {
    reference?: string;
    status?: string;
    [key: string]: unknown;
  };
}

@ApiTags("webhooks")
@Controller("webhooks")
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post("dexpay")
  @HttpCode(HttpStatus.OK)
  @ApiExcludeEndpoint()
  @ApiOperation({ summary: "Webhook DEXPAY" })
  @ApiResponse({ status: 200, description: "Webhook traité" })
  async handleDexpayWebhook(
    @Body() event: WebhookEvent,
  ): Promise<{ received: boolean }> {
    await this.webhooksService.handleDexpayWebhook(event);
    return { received: true };
  }
}
