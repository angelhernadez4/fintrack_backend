import { IntersectionType } from "@nestjs/mapped-types";
import { IsNotEmpty, MaxLength, MinLength } from "class-validator";
import { TokenDto } from "./token.dto";

export class ConfirmAccountDto extends IntersectionType(TokenDto) {}