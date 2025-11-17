import { IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class UpdateCurrentPasswordUserDto {
    @IsNotEmpty({ message: 'La contraseña actual es obligatoria' })
    current_password: string;

    @MinLength(8, { message: 'Mínimo 8 caracteres' })
    @IsNotEmpty({ message: 'La contraseña es obligatoria' })
    password: string
}
