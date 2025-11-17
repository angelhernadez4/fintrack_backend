import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { BudgetsService } from 'src/budgets/budgets.service';

@Injectable()
export class HasAccessGuard implements CanActivate {
    constructor(private readonly budgetsService: BudgetsService) {}

    async canActivate(
        context: ExecutionContext,
    ): Promise<boolean> {
        const request = context.switchToHttp().getRequest()
        const user = request.user;
        const budgetId = request.params.id
        
        const budget = await this.budgetsService.findOne(budgetId);
        
        if (!budget.budget) throw new NotFoundException('Presupuesto no encontrado');

        // validar propietario 
        if (String(budget.budget.user) !== String(user.userId)) {
            throw new ForbiddenException('Acción no válida');
        }
        return true
    }
}
