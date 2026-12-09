import { HttpStatus } from '@nestjs/common';
import { FilterQuery, Model, SortOrder } from 'mongoose';

type PaginateOptions<T> = {
  page?: number;
  limit?: number;
  filter?: FilterQuery<T>;
  sort?: Record<string, SortOrder>;
};

export async function paginate<T>(
  model: Model<T>,
  options: PaginateOptions<T> = {},
) {
  const pageInput = Math.floor(Number(options.page ?? 1));
  const page = Number.isFinite(pageInput) && pageInput > 0 ? pageInput : 1;

  const limitInput = Math.floor(Number(options.limit ?? 10));
  const limit =
    Number.isFinite(limitInput) && limitInput > 0
      ? Math.min(limitInput, 100)
      : 10;

  const filter = options.filter ?? {};
  const sort = options.sort ?? { createdAt: -1 };
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    model.find(filter).sort(sort).skip(skip).limit(limit).exec(),
    model.countDocuments(filter).exec(),
  ]);

  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
    message: 'success',
    status_code: HttpStatus.OK,
  };
}
