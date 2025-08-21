import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './create-product.dto';
import { UpdateProductDto } from './update-product.dto';
import { create } from 'domain';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/guards/role.guards';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from 'src/enum/role.enum';



@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Post('createProduct')
    async createProduct(@Body() createProductDto: CreateProductDto) {
        return this.productsService.createProduct(createProductDto);
    }
    @Get('findAll')
    @Roles(Role.Admin)
    async findAll() {
        return this.productsService.findAll();
    }
    @Get('findbyid/:id')
    @Roles(Role.Admin)
    async findById(@Param('id') id: string) {
        return this.productsService.findById(id);
    }
    @Patch('updateProduct/:id')
    @Roles(Role.Admin)
    async updateProduct(@Param('id') id: string, @Body() updateProductDto:UpdateProductDto ) {
        return this.productsService.updateProduct(id, updateProductDto);
    }

    @Delete('deleteProduct/:id')
    @Roles(Role.Admin)
    async deleteProduct(@Param('id') id: string) {
        return this.productsService.deleteProduct(id);
    }
    // product.controller.ts
@Get('pagination')
@Roles(Role.Admin)
async findAllPagination(
  @Query('search') search: string,
  @Query('page') page: number = 1,
  @Query('limit') limit: number = 3,//default 3 but u can change it if u want if u dont write anything in the query by default its 3
) {
  return this.productsService.findAllPaginated(search,+page, +limit);
}

}
 