import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Products } from 'src/schema/products.schema';
import { generateUniqueSlug } from 'src/utils/generateSlug';
import { paginate } from 'src/utils/pagination.util';

export interface PayloadInsert {
  title: string;
  content: string;
  price: string;
  description: string;
}

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Products.name) private productModel: Model<Products>,
  ) {}

  async findAll(page = 1, limit = 10) {
    const data = await paginate(this.productModel, {
      page,
      limit,
      filter: { deleted_at: { $eq: null } },
      sort: { created_at: -1 }, // Sắp xếp theo createdAt giảm dần
    });

    return data;
  }

  async create(payload: PayloadInsert): Promise<any> {
    const slugProduct = await generateUniqueSlug(
      this.productModel,
      payload.title,
    );
    const dataInsert = {
      ...payload,
      slug: slugProduct,
    };
    const response = await this.productModel.create(dataInsert);
    return {
      status: HttpStatus.CREATED,
      data: response.toObject(),
      message: 'success',
    };
  }
}
