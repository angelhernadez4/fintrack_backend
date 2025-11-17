import { IsEmail, IsNotEmpty } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    name: string;

    @IsNotEmpty({ message: 'El apellido es obligatorio' })
    lastName: string;

    @IsEmail()
    @IsNotEmpty({ message: 'Correo electrónico no válido' })
    email: string;
}
