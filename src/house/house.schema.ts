import { Schema,SchemaFactory } from "@nestjs/mongoose";
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { Document } from "mongoose";

@Schema()
export class House{
    @IsString()
    @IsNotEmpty()
    name: string;
    @IsString()
    @IsNotEmpty()
    address: string;
    @IsNumber()
    price: number;
    @IsNumber()
    bedrooms: number;
    @IsNumber()
    bathrooms: number;
    @IsBoolean()
    garage: boolean;
    @IsString()
    description: string;
}
export const HouseSchema = SchemaFactory.createForClass(House);
export type HouseDocument = House & Document;