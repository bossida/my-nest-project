import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductDTO } from 'src/DTO/product.dto';
import { Product } from 'src/entities/product';
//import { Repository } from 'typeorm/browser/repository/Repository.js';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {

    constructor(@InjectRepository(Product) private productRepository: Repository<Product>) {}

    async addProduct(newProduct: ProductDTO) {
        const { productname, price, image } = newProduct;
        const product = this.productRepository.create({ productname, price, image });
        return await this.productRepository.save(product);
    }

    async getAll(){
        return await this.productRepository.find({order: {price: 'ASC'}});
    }

    async getOne(id : number){
        const product = await this.productRepository.findOne({ where: {id}});
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

}
