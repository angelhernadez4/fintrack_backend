import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BudgetsService } from './budgets.service';
import { CreateBudgetDto } from './dto/create-budget.dto';
import { UpdateBudgetDto } from './dto/update-budget.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';
import { ObjectId } from 'mongoose';
import { IdValidationPipe } from 'src/common/pipes/id-validation/id-validation.pipe';
import { HasAccessGuard } from 'src/common/guard/has-access-guard/has-access.guard';

@Controller('/admin/budgets')
export class BudgetsController {
    constructor(private readonly budgetsService: BudgetsService) {}

    @UseGuards(JwtAuthGuard)
    @Post()
    create( @GetUser('userId', IdValidationPipe) userId: ObjectId, @Body() createBudgetDto: CreateBudgetDto) {
        return this.budgetsService.create(userId, createBudgetDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@GetUser('userId', IdValidationPipe) userId: ObjectId) {
        return this.budgetsService.findAll(userId);
    }

    @UseGuards(JwtAuthGuard, HasAccessGuard)
    @Get(':id')
    findOne(@Param('id', IdValidationPipe) id: ObjectId) {
        return this.budgetsService.findOne(id);
    }

    @UseGuards(JwtAuthGuard, HasAccessGuard)
    @Patch(':id')
    update(@Param('id', IdValidationPipe) id: ObjectId, @Body() updateBudgetDto: UpdateBudgetDto) {
        return this.budgetsService.update(id, updateBudgetDto);
    }

    @UseGuards(JwtAuthGuard, HasAccessGuard)
    @Delete(':id')
    remove(@Param('id', IdValidationPipe) id: ObjectId) {
        return this.budgetsService.remove(id);
    }
}
