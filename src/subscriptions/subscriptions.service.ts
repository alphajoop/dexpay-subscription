import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { DexpayService } from "../dexpay/dexpay.service";
import { PlansService } from "../plans/plans.service";
import { CreateSubscriptionDto } from "./dto/create-subscription.dto";
import { PaymentDetailsDto } from "./dto/payment-details.dto";
import {
  Subscription,
  SubscriptionDocument,
} from "./schemas/subscription.schema";

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    private dexpayService: DexpayService,
    private plansService: PlansService,
  ) {}

  async create(
    createSubscriptionDto: CreateSubscriptionDto,
  ): Promise<{ subscription: Subscription; paymentUrl: string }> {
    const plan = await this.plansService.findOne(createSubscriptionDto.planId);

    if (!plan) {
      throw new NotFoundException("Plan introuvable");
    }

    const reference = `SUB_${Date.now()}_${createSubscriptionDto.userId}`;
    const dexpay = this.dexpayService.getClient();

    try {
      const session = await dexpay.checkoutSessions.create({
        reference,
        item_name: `Abonnement ${plan.name}`,
        amount: plan.price,
        currency: plan.currency,
        success_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/subscription/success`,
        failure_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/subscription/cancel`,
        webhook_url: `${process.env.BACKEND_URL || "http://localhost:3001"}/webhooks/dexpay`,
        metadata: {
          userId: createSubscriptionDto.userId,
          planId: createSubscriptionDto.planId,
          subscriptionType: "monthly",
        },
      });

      const subscription = new this.subscriptionModel({
        userId: createSubscriptionDto.userId,
        userEmail: createSubscriptionDto.userEmail,
        planId: createSubscriptionDto.planId,
        status: "PENDING",
        dexpaySessionReference: reference,
      });

      await subscription.save();

      return {
        subscription,
        paymentUrl: session.data?.payment_url || "",
      };
    } catch (error) {
      throw new BadRequestException(
        `Erreur création abonnement: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  async initiatePayment(
    subscriptionId: string,
    paymentDetails: PaymentDetailsDto,
  ): Promise<string> {
    const subscription = await this.subscriptionModel
      .findById(subscriptionId)
      .exec();

    if (!subscription) {
      throw new NotFoundException("Abonnement introuvable");
    }

    if (!subscription.dexpaySessionReference) {
      throw new BadRequestException("Session de paiement introuvable");
    }

    const dexpay = this.dexpayService.getClient();

    try {
      const attempt = await dexpay.checkoutSessions.createPaymentAttempt(
        subscription.dexpaySessionReference,
        {
          payment_method: "MOBILE_MONEY",
          operator: paymentDetails.operator,
          countryISO: paymentDetails.countryISO,
          customer: {
            name: paymentDetails.customerName,
            phone: paymentDetails.customerPhone,
            email: subscription.userEmail,
          },
        },
      );

      return attempt.data?.payment_url || "";
    } catch (error) {
      throw new BadRequestException(
        `Erreur initiation paiement: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  async findByUser(userId: string): Promise<Subscription[]> {
    return this.subscriptionModel.find({ userId }).populate("planId").exec();
  }

  async findOne(id: string): Promise<Subscription> {
    const subscription = await this.subscriptionModel
      .findById(id)
      .populate("planId")
      .exec();
    if (!subscription) {
      throw new NotFoundException("Abonnement introuvable");
    }
    return subscription;
  }

  async cancel(id: string): Promise<Subscription> {
    const subscription = await this.subscriptionModel
      .findByIdAndUpdate(
        id,
        { status: "CANCELLED", cancelledAt: new Date() },
        { new: true },
      )
      .exec();

    if (!subscription) {
      throw new NotFoundException("Abonnement introuvable");
    }

    return subscription;
  }

  async activateSubscription(reference: string): Promise<void> {
    const now = new Date();
    const nextMonth = new Date(now);
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    await this.subscriptionModel
      .updateOne(
        { dexpaySessionReference: reference },
        {
          status: "ACTIVE",
          currentPeriodStart: now,
          currentPeriodEnd: nextMonth,
          nextBillingDate: nextMonth,
        },
      )
      .exec();
  }
}
