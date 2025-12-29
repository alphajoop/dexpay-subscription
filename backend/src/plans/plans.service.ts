import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { DexpayService } from "../dexpay/dexpay.service";
import { CreatePlanDto } from "./dto/create-plan.dto";
import { Plan, PlanDocument } from "./schemas/plan.schema";

@Injectable()
export class PlansService {
  constructor(
    @InjectModel(Plan.name) private planModel: Model<PlanDocument>,
    private dexpayService: DexpayService,
  ) {}

  async create(createPlanDto: CreatePlanDto): Promise<Plan> {
    try {
      const dexpay = this.dexpayService.getClient();

      const dexpayProduct = await dexpay.products.create({
        name: createPlanDto.name,
        description: createPlanDto.description,
        price: createPlanDto.price,
        currency: createPlanDto.currency,
        type: "RECURRING",
        billing_period: "MONTHLY",
        is_active: createPlanDto.isActive ?? true,
      });

      const plan = new this.planModel({
        ...createPlanDto,
        dexpayProductId: dexpayProduct.data?.id,
      });

      return await plan.save();
    } catch (error) {
      throw new BadRequestException(
        `Erreur lors de la création du plan: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  async findAll(): Promise<Plan[]> {
    return this.planModel.find({ isActive: true }).exec();
  }

  async findOne(id: string): Promise<Plan> {
    const plan = await this.planModel.findById(id).exec();
    if (!plan) {
      throw new NotFoundException(`Plan avec l'ID ${id} introuvable`);
    }
    return plan;
  }

  async update(id: string, updateData: Partial<CreatePlanDto>): Promise<Plan> {
    const plan = await this.planModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();

    if (!plan) {
      throw new NotFoundException(`Plan avec l'ID ${id} introuvable`);
    }

    if (
      plan.dexpayProductId &&
      (updateData.price || updateData.isActive !== undefined)
    ) {
      try {
        const dexpay = this.dexpayService.getClient();
        await dexpay.products.update(plan.dexpayProductId, {
          price: updateData.price,
          is_active: updateData.isActive,
        });
      } catch (error) {
        console.error("Erreur mise à jour DEXPAY:", error);
      }
    }

    return plan;
  }

  async delete(id: string): Promise<void> {
    const result = await this.planModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Plan avec l'ID ${id} introuvable`);
    }
  }
}
