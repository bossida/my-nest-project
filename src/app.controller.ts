import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { product } from './products/product';

@Controller('mystore')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('home')
  @Render('home')
  renderPage() {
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
