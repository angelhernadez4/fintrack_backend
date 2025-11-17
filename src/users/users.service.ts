import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PasswordUserDto } from './dto/password-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './entities/user.entity';
import { Model, ObjectId } from 'mongoose';
import { checkPassword, hashPassword } from 'src/common/utils/auth';
import { UpdateCurrentPasswordUserDto } from './dto/update-password.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private UserModel: Model<User>
    ) {}

    async findOne(id: ObjectId) {        
        const user = await this.UserModel.findById(id).select('-password -confirmed -budgets -__v')
        if (!user) throw new NotFoundException({ success: false, message: 'Usario no registrado' })
        return {
            success: true,
            user
        }
    }

    async update(id: ObjectId, updateUserDto: UpdateUserDto) {
        const { name, lastName, email } = updateUserDto
        const user = await this.UserModel.findOne({email})
        if (!user) throw new NotFoundException({ success: false, message: 'Usario no registrado' })
        if (user && user.id !== id) {
            throw new ConflictException({ success: false, message: 'Correo electrónico ya esta en uso, elige otra opción' })
        }

        user.name = name
        user.lastName = lastName
        user.email = email

        await user.save()
        return {
            success: true,
            message: 'Actualizaste tus datos de manera correcta'
        }
    }

    remove(id: number) {
        return `This action removes a #${id} user`;
    }

    async checkPassword(userId : ObjectId, passwordUserDto: PasswordUserDto) {
        const { password } = passwordUserDto

        const user = await this.UserModel.findById(userId)

        if (!user) {
            throw new NotFoundException({
                success: false,
                message: "Usuario no encontrado, registrate!"
            })
        }

        const isPasswordCorrect = await checkPassword(password, user.password)
        if (!isPasswordCorrect) {
            throw new ForbiddenException({
                success: false,
                message: "La contraseña es incorrecta"
            })
        }
        return {
            success: true,
            message: 'Contraseña correcta'
        }
    }

    async updateCurrentPassword(userId: ObjectId, updateCurrentPassword: UpdateCurrentPasswordUserDto) {
        const { current_password, password } = updateCurrentPassword
        const user = await this.UserModel.findById(userId)

        if (!user) {
            throw new NotFoundException({
                success: false,
                message: "Usuario no encontrado, registrate!"
            })
        }

        const passwordIsCorrect = await checkPassword(current_password, user.password)
        if (!passwordIsCorrect) throw new ForbiddenException({success: false, message: "La contraseña es incorrecta"})
        user.password = await hashPassword(password)
        await user.save()
        return {
            success: true,
            message: 'Contraseña actualizada correctamente'
        }
    }
}
