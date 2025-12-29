import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CreateSubscriptionDto } from "./dto/create-subscription.dto";
import { PaymentDetailsDto } from "./dto/payment-details.dto";
import { Subscription } from "./schemas/subscription.schema";
import { SubscriptionsService } from "./subscriptions.service";

@ApiTags("subscriptions")
@Controller("subscriptions")
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  @ApiOperation({ summary: "Créer un nouvel abonnement" })
  @ApiResponse({
    status: 201,
    description: "Abonnement créé avec URL de paiement",
  })
  async create(@Body() createSubscriptionDto: CreateSubscriptionDto) {
    return this.subscriptionsService.create(createSubscriptionDto);
  }

  @Post(":id/payment")
  @ApiOperation({ summary: "Initier le paiement d'un abonnement" })
  @ApiResponse({ status: 200, description: "URL de paiement générée" })
  async initiatePayment(
    @Param("id") id: string,
    @Body() paymentDetails: PaymentDetailsDto,
  ): Promise<{ paymentUrl: string }> {
    const paymentUrl = await this.subscriptionsService.initiatePayment(
      id,
      paymentDetails,
    );
    return { paymentUrl };
  }

  @Get("user/:userId")
  @ApiOperation({ summary: "Récupérer les abonnements d'un utilisateur" })
  @ApiResponse({ status: 200, description: "Liste des abonnements" })
  async findByUser(@Param("userId") userId: string): Promise<Subscription[]> {
    return this.subscriptionsService.findByUser(userId);
  }

  @Get(":id")
  @ApiOperation({ summary: "Récupérer un abonnement par ID" })
  @ApiResponse({ status: 200, description: "Abonnement trouvé" })
  async findOne(@Param("id") id: string): Promise<Subscription> {
    return this.subscriptionsService.findOne(id);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Annuler un abonnement" })
  @ApiResponse({ status: 200, description: "Abonnement annulé" })
  async cancel(@Param("id") id: string): Promise<Subscription> {
    return this.subscriptionsService.cancel(id);
  }
}
