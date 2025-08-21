import { Optional } from "@nestjs/common";
import { IsBoolean, IsNumber, IsString } from "class-validator";

export class CreateHouseDto{
    @IsString()
    @Optional()
    name: string;
    
    @IsString()
    @Optional()
    address: string;
    
    @IsNumber()
    @Optional()
    price: number;
    
    @IsNumber()
    @Optional()
    bedrooms: number;
    
    @IsNumber()
    @Optional()
    bathrooms: number;
    
    @IsBoolean()
    @Optional()
    garage: boolean;
    
    @IsString()
    @Optional()
    description: string;
}