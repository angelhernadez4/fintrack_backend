import { IsNotEmpty, MaxLength, MinLength, Validate, ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";

@ValidatorConstraint({ name: 'MatchPasswords', async: false })
export class MatchPasswordsConstraint implements ValidatorConstraintInterface {
    validate(password_confirmation: string, validationArguments: ValidationArguments): Promise<boolean> | boolean {
        const object: any = validationArguments.object
        return password_confirmation === object.password
    }

    defaultMessage(validationArguments?: ValidationArguments): string {
        return 'Las contraseñas no son iguales';
    }
}

export class UpdatePasswordWithTokenDto {
    @MinLength(8, {message: 'La contraseña debe tener mínimo 8 caracteres'})
    password: string

    @IsNotEmpty({ message: 'La confirmación de contraseña es obligatoria' })
    @Validate(MatchPasswordsConstraint)
    password_confirmation: string;
}