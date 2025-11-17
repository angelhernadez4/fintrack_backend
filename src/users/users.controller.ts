import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PasswordUserDto } from './dto/password-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';
import { ObjectId } from 'mongoose';
import { IdValidationPipe } from 'src/common/pipes/id-validation/id-validation.pipe';
import { UpdateCurrentPasswordUserDto } from './dto/update-password.dto';

@Controller('/admin/users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @UseGuards(JwtAuthGuard)
    @Get('')
    findOne(@GetUser('userId') userId: ObjectId) {
        return this.usersService.findOne(userId);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update( @Param('id', IdValidationPipe) id: ObjectId, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.update(id, updateUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.usersService.remove(+id);
    }

    @UseGuards(JwtAuthGuard)
    @Post('/update-current-password')
    updateCurrentUserPassword(@GetUser('userId') userId: ObjectId, @Body() updateCurrentPassword: UpdateCurrentPasswordUserDto) {
        return this.usersService.updateCurrentPassword(userId, updateCurrentPassword)
    }

    @UseGuards(JwtAuthGuard)
    @Post('/check-password')
    checkPassword( @GetUser('userId') userId: ObjectId , @Body() passwordUserDto: PasswordUserDto) {
        return this.usersService.checkPassword(userId, passwordUserDto)
    }
}
