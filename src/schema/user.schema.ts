// user.schema.ts
import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  full_name!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({ unique: true, required: true })
  email!: string;

  @Prop({ unique: true, required: true })
  phone_number!: string;

  @Prop({ required: true })
  role!: string;

  @Prop({ type: Date, default: Date.now })
  updated_at!: Date;

  @Prop({ type: Date })
  deleted_at!: Date;

  @Prop({ type: Date, default: Date.now })
  created_at!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
export type UserDocument = User & Document;
