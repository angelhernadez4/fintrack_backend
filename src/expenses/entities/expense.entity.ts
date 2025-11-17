import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Budget } from "src/budgets/entities/budget.entity";

@Schema({ timestamps: true })
export class Expense {
    @Prop({ type: String, required: true, trim: true })
    name: string;

    @Prop({ type: Number, required: true, trim: true })
    amount: number;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Budget' })
    budget: mongoose.Schema.Types.ObjectId
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense)
