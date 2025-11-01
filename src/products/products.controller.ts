import { Controller, Get, Query } from '@nestjs/common';
import { faker } from '@faker-js/faker';

@Controller('api/products')
export class ProductsController {
  private products = (() => {
    faker.seed(42); // stable mock data across restarts
    return Array.from({ length: 10000 }, (_, i) => {
      const id = i + 1;
      return {
        id,
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        imageUrl: `https://picsum.photos/seed/${id}/400/400`,
      };
    });
  })();

  @Get()
  getProducts(@Query('page') page = 1, @Query('limit') limit = 20) {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;
    const data = this.products.slice(start, end);
    return { data, total: this.products.length };
  }
}
