import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
export class SignUp {
    @Prop()
    name: string;

    @Prop()
    lastName: string;

    @Prop()
    email: string;

    @Prop()
    password: string;
}

export const SignInSchema = SchemaFactory.createForClass(SignUp)