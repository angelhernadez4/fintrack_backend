import { IntersectionType, PartialType } from '@nestjs/mapped-types';
import { CreateBudgetDto } from './create-budget.dto';

export class UpdateBudgetDto extends IntersectionType(CreateBudgetDto) {}
