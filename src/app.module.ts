import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product';
import { ProductController } from './products/controller/product/product.controller';
import { ProductModule } from './products/module/product/product.module';
import { ProductService } from './products/service/product/product.service';

@Module({
  imports: [TypeOrmModule.forRoot({ 
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'RootPass1234',
    database: 'nestmysql',
    entities: [Product],
    synchronize: true,
  }), ProductModule
  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}
