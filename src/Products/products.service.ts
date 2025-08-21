import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ProductSchema, ProductDocument } from './products.schema';
import { CreateProductDto } from './create-product.dto';

@Injectable()
export class ProductsService {
    constructor(
        @InjectModel('Product') private productModel: Model<ProductDocument>,
    ) {}


    async createProduct(CreateProductDto: CreateProductDto): Promise<ProductDocument> {
        const createdProduct = new this.productModel(CreateProductDto);
        return createdProduct.save();
    }

    async findAll(): Promise<ProductDocument[]> {
        return this.productModel.find().exec();
    }
    async findById(id: string): Promise<ProductDocument | null> {
        return this.productModel.findById(id).exec();
    }
    async updateProduct(id:string,updateProductDto:CreateProductDto):Promise<ProductDocument | null> {
        return this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true }).exec(); 
    }
    async deleteProduct(id:string):Promise<ProductDocument | null> {
        return this.productModel.findByIdAndDelete(id).exec();
    }
    // product.service.ts
async findAllPaginated(search:string,page: number, limit: number) {
  const skip = (page - 1) * limit;

  const query: any = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    this.productModel.find(query).skip(skip).limit(limit),
    this.productModel.countDocuments(),
  ]);

  return {
    data,
    total,// total number of products
    page,
    lastPage: Math.ceil(total / limit),//ne7sbou f last page total howa les nombres des produits limit howa how many products in every page
  };
}

}