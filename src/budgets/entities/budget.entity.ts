import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Expense } from "src/expenses/entities/expense.entity";
import { User } from "src/users/entities/user.entity";

@Schema({ timestamps: true })
export class Budget {
    @Prop({ type: String, required: true, trim: true })
    name: string;
    
    @Prop({ type: Number, required: true, trim: true })
    amount: number;

    @Prop({ type: [ { type: mongoose.Schema.Types.ObjectId, ref: 'Expense' }]})
    expenses: Expense[]

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user: mongoose.Schema.Types.ObjectId;
}

export const BudgetSchema = SchemaFactory.createForClass(Budget)

