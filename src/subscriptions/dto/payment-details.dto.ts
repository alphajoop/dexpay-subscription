import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString } from "class-validator";

export class PaymentDetailsDto {
  @ApiProperty({
    example: "wave",
    enum: ["wave", "orange_money", "mtn", "moov"],
  })
  @IsEnum(["wave", "orange_money", "mtn", "moov"])
  operator!: string;

  @ApiProperty({ example: "SN", description: "Code pays ISO" })
  @IsString()
  countryISO!: string;

  @ApiProperty({ example: "Jean Dupont", description: "Nom du client" })
  @IsString()
  customerName!: string;

  @ApiProperty({ example: "+221771234567", description: "Téléphone du client" })
  @IsString()
  customerPhone!: string;
}
