import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateExpenseDto {
    @IsNotEmpty({ message: 'El nombre del gasto es obligatorio' })
    name: string;

    @IsNumber()
    @IsNotEmpty({ message: 'La cantidad del gasto es obligatorio' })
    amount: number;
}
