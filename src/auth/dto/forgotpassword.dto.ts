import { IntersectionType } from "@nestjs/mapped-types";
import { EmailDto } from "./email.dto";

export class ForgotPasswordDto extends IntersectionType(EmailDto) {}