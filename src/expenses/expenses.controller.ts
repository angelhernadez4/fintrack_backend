import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { ObjectId } from 'mongoose';
import { GetUser } from 'src/auth/get-user.decorator';
import { IdValidationPipe } from 'src/common/pipes/id-validation/id-validation.pipe';

@Controller('/admin/expenses')
export class ExpensesController {
    constructor(private readonly expensesService: ExpensesService) {}

    @Post('/:budgetId')
    create( @Param('budgetId', IdValidationPipe) budgetId: ObjectId ,@Body() createExpenseDto: CreateExpenseDto) {
        return this.expensesService.create(budgetId, createExpenseDto);
    }

    @Get()
    findAll(@GetUser('userId') userId: ObjectId) {
        return this.expensesService.findAll(userId);
    }

    @Get(':id')
    findOne(@Param('id', IdValidationPipe) id: ObjectId) {
        return this.expensesService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id', IdValidationPipe) id: ObjectId, @Body() updateExpenseDto: UpdateExpenseDto) {
        return this.expensesService.update(id, updateExpenseDto);
    }

    @Delete(':id')
    remove(@Param('id', IdValidationPipe) id: ObjectId) {
        return this.expensesService.remove(id);
    }
}
