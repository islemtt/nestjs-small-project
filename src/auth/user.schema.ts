import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Role } from "src/enum/role.enum";

@Schema()
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ default: false })
  isEmailVerified: boolean;

  @Prop()
  emailVerificationToken?: string;

  @Prop({ type: String, default: null })
recoveryToken: string | null;

@Prop({ type: Date, default: null })
recoveryTokenExpires: Date | null;

@Prop({ type: [String], enum: Role, default: [Role.User] })
  roles: Role[];

  
}
export const UserSchema = SchemaFactory.createForClass(User);
export type UserDocument = User & Document;