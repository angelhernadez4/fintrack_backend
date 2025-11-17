import { IntersectionType } from "@nestjs/mapped-types";
import { EmailDto } from "./email.dto";
import { IsNotEmpty } from "class-validator";

export class RequestNewTokenDto extends IntersectionType(EmailDto) {
    @IsNotEmpty({message: 'El tipo de pedir nuevo token es obligatorio'})
    type: string
}