import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/users/entities/user.entity';
import { Token, TokenSchema } from 'src/token/entities/token.entity';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmailService } from 'src/email/email.service';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
    imports: [
        PassportModule,
        MongooseModule.forFeature(
            [
                { name: User.name, schema: UserSchema }, 
                { name: Token.name,schema: TokenSchema },
            ]
        ),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET')
            }),
            inject: [ConfigService],
        }),
    ],
    providers: [AuthService, EmailService, JwtStrategy],
    controllers: [AuthController],
    exports: [JwtStrategy]
})
export class AuthModule {}
