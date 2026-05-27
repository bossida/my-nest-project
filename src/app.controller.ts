import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { ProductService } from './products/service/product/product.service';

@Controller('mystore')
export class AppController {
  //constructor(private readonly appService: AppService) {}

  constructor(private readonly productService: ProductService) {}

  // @Get()
  // getHello(): string {
  //   return this.appService.getHello();
  // }

  @Get('home')
  @Render('home')
  async renderPage() {
    const product = await this.productService.getAll();
    console.log(product);
    return { product };
  } 

  @Get('add-product')
  @Render('add-product')
  renderAddProductPage() {
    return null;
  }

  @Get('edit-product')
  @Render('edit-product')
  renderEditProductPage() {
    return null;
  }

}
