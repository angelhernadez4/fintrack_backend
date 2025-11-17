import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBudgetDto } from './dto/create-budget.dto';
import { UpdateBudgetDto } from './dto/update-budget.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Budget } from './entities/budget.entity';
import { Model, ObjectId } from 'mongoose';
import { NotFoundError } from 'rxjs';

@Injectable()
export class BudgetsService {
    constructor( @InjectModel(Budget.name) private BudgetModel: Model<Budget> ) {}

    async create(userId: ObjectId, createBudgetDto: CreateBudgetDto) {
        const budget = new this.BudgetModel(createBudgetDto)
        budget.user = userId
        await this.BudgetModel.create(budget)
        return {
            success: true,
            message: 'Presupuesto creado correctamente'
        }
    }

    async findAll(userId: ObjectId) {
        const budgets = await this.BudgetModel.find({user: userId}).select('-__v -expenses')
        return {
            success: true,
            budgets
        }
    }

    async findOne(id: ObjectId) {
        const budget = await this.BudgetModel.findById(id).populate('expenses').select('-__v') // .populate('expenses')
        return {
            success: true,
            budget
        }
    }

    async update(id: ObjectId, updateBudgetDto: UpdateBudgetDto) {
        const { name, amount } = updateBudgetDto
        const budget = await this.BudgetModel.findById(id)
        if (!budget) {
            throw new NotFoundException({
                success: false,
                message: 'Presupuesto no encontrado'
            })
        }
        budget.name = name
        budget.amount = amount
        await budget.save()

        return {
            success: true,
            message: 'Presupuesto actualizado correctamente'
        }
    }

    async remove(id: ObjectId) {
        const budget = await this.BudgetModel.findById(id)
        if (!budget) {
            throw new NotFoundException({
                success: false,
                message: 'Presupuesto no encontrado'
            })
        }
        await budget.deleteOne()
        return {
            success: true,
            message: 'Presupuesto eliminado correctamente'
        }
    }
}
