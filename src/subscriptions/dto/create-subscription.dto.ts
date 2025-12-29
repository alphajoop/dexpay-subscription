import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsMongoId, IsString } from "class-validator";

export class CreateSubscriptionDto {
  @ApiProperty({ example: "user_123", description: "ID de l'utilisateur" })
  @IsString()
  userId!: string;

  @ApiProperty({
    example: "user@example.com",
    description: "Email de l'utilisateur",
  })
  @IsEmail()
  userEmail!: string;

  @ApiProperty({
    example: "507f1f77bcf86cd799439011",
    description: "ID du plan MongoDB",
  })
  @IsMongoId()
  planId!: string;
}
