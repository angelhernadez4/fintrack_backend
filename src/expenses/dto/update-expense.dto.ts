import { IntersectionType } from '@nestjs/mapped-types';
import { CreateExpenseDto } from './create-expense.dto';

export class UpdateExpenseDto extends IntersectionType(CreateExpenseDto) {}
