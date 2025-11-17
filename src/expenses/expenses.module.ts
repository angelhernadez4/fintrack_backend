import { Module } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { ExpensesController } from './expenses.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Expense, ExpenseSchema } from './entities/expense.entity';
import { Budget, BudgetSchema } from 'src/budgets/entities/budget.entity';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Expense.name, schema: ExpenseSchema },
            { name: Budget.name, schema: BudgetSchema }
        ])
    ],
    controllers: [ExpensesController],
    providers: [ExpensesService],
})
export class ExpensesModule {}
