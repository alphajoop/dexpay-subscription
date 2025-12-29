import { ApiProperty } from "@nestjs/swagger";
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from "class-validator";

export class CreatePlanDto {
  @ApiProperty({ example: "Plan Starter", description: "Nom du plan" })
  @IsString()
  name!: string;

  @ApiProperty({
    example: "Parfait pour les débutants",
    description: "Description du plan",
  })
  @IsString()
  description!: string;

  @ApiProperty({ example: 5000, description: "Prix mensuel en centimes" })
  @IsNumber()
  @Min(100)
  price!: number;

  @ApiProperty({
    example: "XOF",
    enum: ["XOF", "XAF", "GNF"],
    description: "Devise",
  })
  @IsEnum(["XOF", "XAF", "GNF"])
  currency!: string;

  @ApiProperty({
    example: ["5 utilisateurs", "Stockage 10GB", "Support email"],
    description: "Liste des fonctionnalités",
  })
  @IsArray()
  @IsString({ each: true })
  features!: string[];

  @ApiProperty({
    example: true,
    required: false,
    description: "Plan actif ou non",
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
