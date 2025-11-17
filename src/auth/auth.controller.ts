import { Body, Controller, HttpCode, Param, Post, Request } from '@nestjs/common';
import { SignUpDto } from './dto/signup.dto';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/signin.dto';
import { ConfirmAccountDto } from './dto/confirmaccount.dto';
import { RequestNewTokenDto } from './dto/requestnewtoken.dto';
import { ForgotPasswordDto } from './dto/forgotpassword.dto';
import { ValidateTokenDto } from './dto/validatetoken.dto';
import { UpdatePasswordWithTokenDto } from './dto/updatepasswordwithtoken.dto';

@Controller('auth')
export class AuthController {

    constructor( private readonly authService: AuthService ) {}

    // SIGNIN
    @HttpCode(201)
    @Post('signup')
    async signUp(@Body() signupData: SignUpDto) {
        return this.authService.signUp(signupData)
    }

    // LOGIN
    @HttpCode(200)
    @Post('login')
    async login(@Body() signinData: SignInDto) {
        return this.authService.login(signinData)
    }

    // CONFIRM ACCOUNT
    @HttpCode(200)
    @Post('confirm-account')
    async confirmAccount(@Body() confirmAccount: ConfirmAccountDto) {
        return this.authService.confirmAccount(confirmAccount)
    }

    // TODO: LOGOUT

    // FORGOT PASSWORD
    @Post('forgot-password')
    async forgotPassword(@Body() forgotPassword: ForgotPasswordDto) {
        return this.authService.forgotPassword(forgotPassword)
    }

    // REQUEST CONFIRMATION CODE
    @HttpCode(200)
    @Post('request-token')
    async requestNewToken(@Body() requestNewTokenDto: RequestNewTokenDto) {
        return this.authService.requestNewToken(requestNewTokenDto)
    }

    // VALIDATE TOKEN
    @HttpCode(200)
    @Post('validate-token')
    async validateToken(@Body() validateToken: ValidateTokenDto) {
        return this.authService.validateToken(validateToken)
    }

    // UPDATE PASSWORD WITH TOKEN
    @HttpCode(200)
    @Post('update-password/:token')
    async updatePasswordWithToken( @Param('token') token: string, @Body() updatePasswordWithToken: UpdatePasswordWithTokenDto) {
        return this.authService.updatePasswordWithToken(token, updatePasswordWithToken)
    }
}
