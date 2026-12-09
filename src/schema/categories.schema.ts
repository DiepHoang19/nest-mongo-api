import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Date, Document } from 'mongoose';
@Schema({ timestamps: true })
export class Categories extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ type: Date, default: Date.now })
  created_at!: Date;

  @Prop({ type: Date, default: Date.now })
  updated_at!: Date;

  @Prop({ type: Date, default: null })
  deleted_at!: Date;
}

export const CategoriesSchema = SchemaFactory.createForClass(Categories);
export type CategoriesDocument = Categories & Document;
