import { ConflictException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Token } from 'src/token/entities/token.entity';
import { User } from 'src/users/entities/user.entity';
import { SignUpDto } from './dto/signup.dto';
import { checkPassword, hashPassword } from 'src/common/utils/auth';
import { generateToken } from 'src/common/utils/token';
import { SignInDto } from './dto/signin.dto';
import { JwtService } from '@nestjs/jwt';
import { EmailService } from 'src/email/email.service';
import { ConfirmAccountDto } from './dto/confirmaccount.dto';
import { RequestNewTokenDto } from './dto/requestnewtoken.dto';
import { ForgotPasswordDto } from './dto/forgotpassword.dto';
import { ValidateTokenDto } from './dto/validatetoken.dto';
import { UpdatePasswordWithTokenDto } from './dto/updatepasswordwithtoken.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private UserModel: Model<User>,
        @InjectModel(Token.name) private TokenModel: Model<Token>,
        private jwtService: JwtService,
        private readonly emailService: EmailService
    ) {}

    async signUp(signupData: SignUpDto) {
        const { name, username ,email, password } = signupData
        
        // Prevent duplicates
        const emailExists = await this.UserModel.findOne({email})
        const userNameExist = await this.UserModel.findOne({username})

        if (emailExists || userNameExist) {
            throw new ConflictException({
                success: false,
                message: "El usuario ya esta registrado."
            })
        }

        const user = new this.UserModel(signupData)        
        
        // Hash password
        user.password = await hashPassword(password)

        // Generate token
        const token = new this.TokenModel({
            token: generateToken(),
            user: user.id,
            createdAt: new Date()
        })

        // Send email
        this.emailService.sendConfirmationEmail({
            email,
            name,
            token: token.token
        })

        // Save
        await Promise.allSettled([this.UserModel.create(user), this.TokenModel.create(token)]) 
        
        return {
            success: true,
            message: 'Cuenta creada, revisa tu correo electrónico para confirmarla.'
        }
    }

    async login(signinData: SignInDto) {
        const { username, password } = signinData
        
        // If a user exists
        const user = await this.UserModel.findOne({username})
        if (!user) {
            throw new NotFoundException({
                success: false,
                message: "Usuario no encontrado, registrate!"
            })
        }

        // If the user is confirmed
        if (!user.confirmed) {
            const token = new this.TokenModel()
            token.user = user.id
            token.token = generateToken()
            await this.TokenModel.create(token)

            this.emailService.sendConfirmationEmail({email: user.email, name: user.name, token: token.token})

            throw new UnauthorizedException({
                success: false,
                message: "La cuenta no ha sido confirmada, hemos enviado un correo de confirmación"
            })
        }

        // Check password
        const isPasswordCorrect = await checkPassword(password, user.password)
        if (!isPasswordCorrect) {
            throw new UnauthorizedException({
                success: false,
                message: "Contraseña incorrecta"
            })
        }

        const jwt = this.generateJWT(username ,user.id)
        return { access_token: (await jwt).accessToken, success: (await jwt).success , user}
    }

    async confirmAccount(confirmAccount: ConfirmAccountDto) {
        const { token } = confirmAccount
        const tokenExists = await this.TokenModel.findOne({token})

        if (!tokenExists) {
            throw new NotFoundException({
                success: false,
                message: "Token no válido."
            })
        }

        const user = await this.UserModel.findById(tokenExists.user)
        if (!user) {
            throw new NotFoundException({
                success: false,
                message: "Usuario no encontrado."
            })
        }
        user.confirmed = true

        await Promise.allSettled([user.save(), tokenExists.deleteOne()])
        return {
            success: true,
            message: 'Cuenta confirmada correctamente.'
        }
    }

    async requestNewToken(requestNewTokenDto: RequestNewTokenDto) {
        const { email, type } = requestNewTokenDto

        const user = await this.UserModel.findOne({ email })

        if (!user) {
            throw new NotFoundException({
                success: false,
                message: "El usuario no esta registrado."
            })
        }

        if (user.confirmed && type === 'confirmation') {
            throw new UnauthorizedException({
                success: false,
                message: "El usuario ya esta confirmado."
            })
        }

        // Verificar si ya existe un token activo para este usuario
        const existingToken = await this.TokenModel.findOne({ 
            user: user._id,
            createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Últimas 24 horas
        })

        if (existingToken) {
            throw new ConflictException({
                success: false,
                message: "Ya hay un token activo. Espera a que expire o usa el token existente."
            })
        }

        // TOKEN
        const token = new this.TokenModel()
        token.token = generateToken()
        token.user = user.id

        this.emailService.sendRequestNewTokenEmail({
            email: user.email,
            name: user.name,
            token: token.token,
            type
        })

        await Promise.allSettled([ user.save(), this.TokenModel.create(token) ])
        return {
            success: true,
            message: 'Se envío un nuevo token a tu correo electrónico, revisalo.'
        }
    }

    async forgotPassword(forgotPassword: ForgotPasswordDto) {
        const { email } = forgotPassword

        const user = await this.UserModel.findOne({email})
        if (!user) {
            throw new ConflictException({
                success: false,
                message: "El usuario no esta registrado."
            });
        }

        const token = new this.TokenModel()
        token.token = generateToken()
        token.user = user.id
        await this.TokenModel.create(token)

        this.emailService.sendPasswordResetTokenEmail({
            email: user.email,
            name: user.name,
            token: token.token
        })
        return {
            success: true,
            message: 'Revisa tu correo electrónico para seguir las instrucciones.'
        }
    }

    async validateToken(validateToken: ValidateTokenDto) {
        const { token } = validateToken
        const tokenExists = await this.TokenModel.findOne({token})
        
        if (!tokenExists) {
            throw new NotFoundException({
                success: false,
                message: "Token no válido."
            })
        }

        return {
            success: true,
            message: 'Token válido, define tu nueva contraseña'
        }
    }

    async updatePasswordWithToken(token: string, updatePasswordWithToken: UpdatePasswordWithTokenDto) {
        const { password } = updatePasswordWithToken
        const tokenExists = await this.TokenModel.findOne({token})

        if (!tokenExists) {
            throw new NotFoundException({
                success: false,
                message: "Token no válido."
            })
        }

        const user = await this.UserModel.findById(tokenExists.user)
        if (!user) {
            throw new ConflictException({
                success: false,
                message: "El usuario no esta registrado."
            });
        }
        user.password = await hashPassword(password)
        await Promise.allSettled([ user.save(), tokenExists.deleteOne() ])
        return {
            success: true,
            message: 'Contraseña modificada correctamente'
        }
    }

    async generateJWT(username: string, userId: string) {
        const accessToken = this.jwtService.sign({username, sub: userId}, { expiresIn: '1d' })
        return {accessToken, success: true}
    }
}
