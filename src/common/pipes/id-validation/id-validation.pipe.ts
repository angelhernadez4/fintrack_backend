import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { isValidObjectId } from 'mongoose';

@Injectable()
export class IdValidationPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata) {
        if (!isValidObjectId(value)) {
            throw new BadRequestException({
                succes: false,
                message: `El ID ${value} no es válido.`
            })
        }
        return value
    }
}

