import { Injectable, Logger } from "@nestjs/common";
import { SubscriptionsService } from "../subscriptions/subscriptions.service";

interface WebhookEvent {
  type: string;
  data: {
    reference?: string;
    status?: string;
    [key: string]: unknown;
  };
}

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);

  constructor(private subscriptionsService: SubscriptionsService) {}

  async handleDexpayWebhook(event: WebhookEvent): Promise<void> {
    this.logger.log(`Webhook reçu: ${event.type}`);

    try {
      switch (event.type) {
        case "checkout.completed":
          await this.handleCheckoutCompleted(event);
          break;
        case "checkout.failed":
          this.logger.warn(`Paiement échoué: ${event.data.reference}`);
          break;
        default:
          this.logger.log(`Type de webhook non géré: ${event.type}`);
      }
    } catch (error) {
      this.logger.error(
        `Erreur traitement webhook: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
      throw error;
    }
  }

  private async handleCheckoutCompleted(event: WebhookEvent): Promise<void> {
    const { reference } = event.data;

    if (!reference) {
      this.logger.error("Référence manquante dans le webhook");
      return;
    }

    this.logger.log(`Activation de l'abonnement: ${reference}`);
    await this.subscriptionsService.activateSubscription(reference);
  }
}
