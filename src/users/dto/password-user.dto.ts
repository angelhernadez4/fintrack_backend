import { IsNotEmpty, MaxLength } from "class-validator";

export class PasswordUserDto {
    @IsNotEmpty({ message: 'La contraseña es obligatoria' })
    password: string
}
