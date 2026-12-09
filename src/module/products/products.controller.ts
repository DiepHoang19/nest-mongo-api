import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { PayloadInsert, ProductService } from './product.service';
import { Products } from 'src/schema/products.schema';

@Controller('/product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('')
  getAllProducts(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.productService.findAll(Number(page), Number(limit));
  }

  @Post('')
  createProduct(@Body() payload: PayloadInsert) {
    return this.productService.create(payload);
  }
}
