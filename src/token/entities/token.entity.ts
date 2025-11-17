import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { User } from "src/users/entities/user.entity";

@Schema()
export class Token {
    @Prop({ type: String, required: true })
    token: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user: User;

    @Prop({ type: Date, default: Date.now, index: { expireAfterSeconds: 600 } })
    createdAt: Date;
}

export const TokenSchema = SchemaFactory.createForClass(Token)
