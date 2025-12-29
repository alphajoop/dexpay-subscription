import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CreatePlanDto } from "./dto/create-plan.dto";
import { PlansService } from "./plans.service";
import { Plan } from "./schemas/plan.schema";

@ApiTags("plans")
@Controller("plans")
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Post()
  @ApiOperation({ summary: "Créer un nouveau plan d'abonnement" })
  @ApiResponse({ status: 201, description: "Plan créé avec succès" })
  async create(@Body() createPlanDto: CreatePlanDto): Promise<Plan> {
    return this.plansService.create(createPlanDto);
  }

  @Get()
  @ApiOperation({ summary: "Lister tous les plans actifs" })
  @ApiResponse({ status: 200, description: "Liste des plans" })
  async findAll(): Promise<Plan[]> {
    return this.plansService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Récupérer un plan par ID" })
  @ApiResponse({ status: 200, description: "Plan trouvé" })
  @ApiResponse({ status: 404, description: "Plan introuvable" })
  async findOne(@Param("id") id: string): Promise<Plan> {
    return this.plansService.findOne(id);
  }

  @Put(":id")
  @ApiOperation({ summary: "Mettre à jour un plan" })
  @ApiResponse({ status: 200, description: "Plan mis à jour" })
  async update(
    @Param("id") id: string,
    @Body() updateData: Partial<CreatePlanDto>,
  ): Promise<Plan> {
    return this.plansService.update(id, updateData);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Supprimer un plan" })
  @ApiResponse({ status: 204, description: "Plan supprimé" })
  async delete(@Param("id") id: string): Promise<void> {
    return this.plansService.delete(id);
  }
}
