import { IsNotEmpty } from "class-validator";

export class SignInDto {
    @IsNotEmpty({ message: 'El username del usuario es obligatorio' })
    username: string;

    @IsNotEmpty({ message: 'La contraseña del usuario es obligatorio' })
    password: string;
}
