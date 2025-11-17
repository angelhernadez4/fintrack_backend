import { IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class TokenDto {
    @IsNotEmpty({message: 'El token es obligatorio'})
    @MinLength(6, {message: 'Mínimo 6 caracteres'})
    @MaxLength(6, {message: 'Máximo 6 caracteres'})
    token: string;
}