import { Controller, Get, Query } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Get('hello')
  getHello(): string {
    return 'Hello from NestJS backend!';
  }
}


@Controller('api/products')
export class ProductController {
  private products = Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    description: `This is product ${i + 1}`,
    imageUrl: `https://picsum.photos/seed/${i}/200/200`
  }));

  @Get()
  getProducts(@Query('page') page = 1, @Query('limit') limit = 20) {
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = this.products.slice(start, end);
    return { data, total: this.products.length };
  }
}

