import { IntersectionType } from "@nestjs/mapped-types";
import { TokenDto } from "./token.dto";

export class ValidateTokenDto extends IntersectionType(TokenDto) {}