import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ timestamps: true })
export class User {
    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: String, required: true, unique: true })
    username: string;

    @Prop({ type: String, required: false })
    lastName: string;

    @Prop({ type: String, default: '' })
    photo: string;

    @Prop({ type: String, required: true, lowercase: true, unique: true })
    email: string;

    @Prop({ type: String, required: false })
    password: string;

    @Prop({ type: Boolean, default: false })
    confirmed: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User)
