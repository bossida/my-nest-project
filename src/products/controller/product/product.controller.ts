import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query, Redirect, Render, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductDTO } from 'src/DTO/product.dto';
import { Product } from 'src/entities/product';
import { ProductService } from 'src/products/service/product/product.service';
import { diskStorage } from 'multer';

@Controller('product')
export class ProductController {

    constructor(private productService: ProductService) {}

    @Post('create')
    @Redirect('/mystore/home')
    @UseInterceptors(
        FileInterceptor('image', {
            storage: diskStorage({
                destination: './public/uploads',
                filename : (req, file, cb) =>{
                    const timestamp = Date.now();
                    console.log('Uploading file:', { originalname: file.originalname, timestamp });
                    cb(null, `${timestamp}-${file.originalname}`);
                },
            }),
        }),
    )
    async addProduct(@Body()  productData: ProductDTO, @UploadedFile() file: Express.Multer.File ) {
        console.log('addProduct --');
        console.log('addProduct called', { productData, file: file?.filename });
        
        if (file){
            productData.image = file.filename;
        }
        await this.productService.addProduct(productData);
        return 'Product added successfully';
    }


    @Put('update/:id')
    @Redirect('/mystore/home')
    @UseInterceptors(
        FileInterceptor('image', {
            storage: diskStorage({
                destination: './public/uploads',
                filename : (req, file, cb) =>{
                    const timestamp = Date.now();
                    console.log('Uploading file:', { originalname: file.originalname, timestamp });
                    cb(null, `${timestamp}-${file.originalname}`);
                },
            }),
        }),
    )
    async updateProduct(
        @Param('id', ParseIntPipe) id: number,
        @Body()  productData: ProductDTO, 
        @UploadedFile() file: Express.Multer.File ) {
        console.log('addProduct --');
        console.log('addProduct called', { productData, file: file?.filename });
        
        if (file){
            productData.image = file.filename;
        }
        await this.productService.updateProduct(productData, id);
        return 'Product added successfully';
    }

    @Get('getOne/:id')
    @Render('edit-product')
    async getOneForView(@Param('id', ParseIntPipe ) id: number)  {
        const product = await this.getOne(id);
        return {product};
    }

    @Get('/rest/getOne/:id')
    async getOne(@Param('id', ParseIntPipe ) id: number)  {
        const product = await this.productService.getOne(id);
        return product;
    }

    @Post('search')
    @Render('search-product')
    async searchProducts(@Body('query') query: string) {
        const products = await this.searchProductsMatching(query);
        return { products};
    }

    @Get('/rest/search')
    async searchProductsMatching(@Query('query') query: string) {
        const products = await this.productService.searchProducts(query);
        return  products ;
    }

    // @Get('search')
    // @Render('search-product')
    // async showSearch() {
    //     return { products: [], query: '' };
    // }

    // @Get('getAll')
    // async getAll(){
    //     return await this.productService.getAll();
    // }

}


