import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { HouseDocument } from './house.schema';
import { Model } from 'mongoose';
import { CreateHouseDto } from './create-house.dto';
import { UpdateHouseDto } from './update-house.dto';
@Injectable()
export class HouseService {
    constructor(
        @InjectModel('House') private houseModel: Model<HouseDocument>,
    ) {}
    async createHouse(CreateHouseDto:CreateHouseDto):Promise<HouseDocument> {
        const createdHouse = new this.houseModel(CreateHouseDto);
        return createdHouse.save();
    }
    async findAll():Promise<HouseDocument[]> {
        return this.houseModel.find().exec();
    }
    async findById(id: string): Promise<HouseDocument | null> {
        return this.houseModel.findById(id).exec();
    }
    async updateHouse(id:string,updateHouseDto:UpdateHouseDto):Promise<HouseDocument | null> {
        return this.houseModel.findByIdAndUpdate(id, updateHouseDto, { new: true }).exec(); 
    }
    async deleteHouse(id:string):Promise<HouseDocument | null> {
        return this.houseModel.findByIdAndDelete(id).exec();
    }
}
