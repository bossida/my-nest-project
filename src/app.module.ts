import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product';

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
  })
  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}
