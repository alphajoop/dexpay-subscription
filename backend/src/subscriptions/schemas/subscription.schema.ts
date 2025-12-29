import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type SubscriptionDocument = HydratedDocument<Subscription>;

@Schema({ timestamps: true })
export class Subscription {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true })
  userEmail!: string;

  @Prop({ type: Types.ObjectId, ref: "Plan", required: true })
  planId!: Types.ObjectId;

  @Prop({
    required: true,
    enum: ["PENDING", "ACTIVE", "CANCELLED", "EXPIRED"],
    default: "PENDING",
  })
  status!: string;

  @Prop()
  dexpaySessionReference?: string;

  @Prop()
  dexpaySubscriptionId?: string;

  @Prop()
  currentPeriodStart?: Date;

  @Prop()
  currentPeriodEnd?: Date;

  @Prop()
  nextBillingDate?: Date;

  @Prop()
  cancelledAt?: Date;
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);
