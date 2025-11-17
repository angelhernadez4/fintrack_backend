import { IsNotEmpty } from "class-validator";

export class SignUpDto {
    @IsNotEmpty({message: 'El nombre del usuario es obligatorio'})
    name: string;

    @IsNotEmpty({ message: 'El username del usuario es obligatorio' })
    username: string;

    @IsNotEmpty({ message: 'El apellido del usuario es obligatorio' })
    lastName: string;

    @IsNotEmpty({ message: 'El correo electrónico del usuario es obligatorio' })
    email: string;

    @IsNotEmpty({ message: 'La contraseña del usuario es obligatorio' })
    password: string;
}