import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { Model, ObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Expense } from './entities/expense.entity';
import { Budget } from 'src/budgets/entities/budget.entity';

@Injectable()
export class ExpensesService {
    constructor(
        @InjectModel(Expense.name) private ExpenseModel: Model<Expense>,
        @InjectModel(Budget.name) private BudgetModel: Model<Budget>
    ) {}

    async create(budgetId : ObjectId, createExpenseDto: CreateExpenseDto) {
        const expense = new this.ExpenseModel({
            ...createExpenseDto,
            budget: budgetId
        })
        await expense.save()

        const budget = await this.BudgetModel.findById(budgetId)
        if (!budget) throw new NotFoundException({ success: false, message: 'Presupuesto no encontrado '})
            
        budget.expenses.push(expense.id)

        await budget.save()
        return {
            success: true,
            message: 'Gasto agregado correctamente'
        }
    }

    async findAll(userId: ObjectId) {
        const expenses = await this.ExpenseModel.find({user: userId}).select('-__v')
        return {
            success: true,
            expenses
        }
    }

    async findOne(id: ObjectId) {
        const expense = await this.ExpenseModel.findById(id)

        if (!expense) {
            throw new NotFoundException({
                success: false,
                message: 'Gasto no encontrado'
            })
        }

        return {
            success: true,
            expense
        }
    }

    async update(id: ObjectId, updateExpenseDto: UpdateExpenseDto) {
        const { name, amount } = updateExpenseDto
        const expense = await this.ExpenseModel.findById(id)
        if (!expense) {
            throw new NotFoundException({
                success: false,
                message: 'Gasto no encontrado'
            })
        }
        expense.name = name
        expense.amount = amount
        await expense.save()

        return {
            success: true,
            message: 'Gasto actualizado correctamente'
        }
    }

    async remove(id: ObjectId) {
        const expense = await this.ExpenseModel.findById(id);
        if (!expense) {
            throw new NotFoundException({
            success: false,
            message: 'Gasto no encontrado',
            });
        }

        await expense.deleteOne();

        await this.BudgetModel.findByIdAndUpdate(expense.budget, {
            $pull: { expenses: id },
        });

        return {
            success: true,
            message: 'Gasto eliminado correctamente',
        };
    }

}