import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { HouseService } from './house.service';
import { CreateHouseDto } from './create-house.dto';
import { UpdateHouseDto } from './update-house.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/guards/role.guards';



@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('house')
export class HouseController {
    constructor(private readonly houseService: HouseService) {}
    @Post('createHouse')
    async createHouse(@Body() createHouseDto:CreateHouseDto) {
        return this.houseService.createHouse(createHouseDto);
    }
    @Get('findAll')
    async findAll() {
        return this.houseService.findAll();
    }
    @Get('findbyid/:id')
    async findById(@Param('id') id: string) {
        return this.houseService.findById(id);
    }
    @Patch('updateHouse/:id')
    async updateHouse(@Param('id') id: string, @Body() updateHouseDto: UpdateHouseDto) {
        return this.houseService.updateHouse(id, updateHouseDto);   
    }
    @Delete('deleteHouse/:id')
    async deleteHouse(@Param('id') id: string) {
        return this.houseService.deleteHouse(id);
    }
}
