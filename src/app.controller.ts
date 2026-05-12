import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { product } from './products/product';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('mystore')
  @Render('home')
  renderPage() {
    return { product };
  } 

  @Get('add-product')
  renderAddProductPage() {
    return null;
  }
}
