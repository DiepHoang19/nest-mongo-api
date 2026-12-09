import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Date, Decimal128, Document } from 'mongoose';

@Schema({ timestamps: true })
export class Products extends Document {
  @Prop({ required: true })
  title!: string;

  @Prop()
  content!: string;

  @Prop({ unique: true, type: mongoose.Schema.Types.String })
  slug!: string;

  @Prop({ required: true, type: mongoose.Schema.Types.Number, default: 0 })
  quantity!: number;

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128, default: 0 })
  price!: Decimal128;

  @Prop({ type: mongoose.Schema.Types.String })
  description!: string;

  @Prop({ type: Date, default: Date.now })
  updated_at!: Date;

  @Prop({ type: Date, default: Date.now })
  created_at!: Date;

  @Prop({ type: Date, default: null })
  deleted_at!: Date;
}

export const ProductsSchema = SchemaFactory.createForClass(Products);
export type ProductsDocument = Products & Document;
