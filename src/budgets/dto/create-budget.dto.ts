import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateBudgetDto {
    @IsNotEmpty({ message: 'El nombre del presupuesto es obligatorio' })
    name: string;

    @IsNotEmpty({ message: 'La cantidad del presupuesto es obligatorio' })
    @IsNumber()
    amount: number;
}
