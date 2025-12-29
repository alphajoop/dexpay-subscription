import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type PlanDocument = HydratedDocument<Plan>;

@Schema({ timestamps: true })
export class Plan {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ required: true, enum: ["XOF", "XAF", "GNF"], default: "XOF" })
  currency!: string;

  @Prop({ required: true, type: [String] })
  features!: string[];

  @Prop({ default: true })
  isActive!: boolean;

  @Prop()
  dexpayProductId?: string;

  @Prop()
  stripeProductId?: string;
}

export const PlanSchema = SchemaFactory.createForClass(Plan);
