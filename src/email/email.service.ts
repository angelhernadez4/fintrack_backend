import { Injectable } from '@nestjs/common';
import { Email } from 'src/common/types';
import { transporter } from 'src/config/nodemailer';

@Injectable()
export class EmailService {
    sendConfirmationEmail = async (user : Email) => {
        const info = await transporter.sendMail({
            from: `FinTrack <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: 'FinTrack - Confirma tu cuenta',
            text: 'FinTrack - Confirma tu cuenta',
            html: 
            `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="background-color: #172554;">
                    <table style="width: 100%; max-width: 600px; margin: 0 auto;">
                        <thead>
                            <tr>
                                <th>FOTO TT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="padding: 30px 40px; text-align: center;">
                                    <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 3rem; text-align: center; margin: 20px 0;">Confirma tu cuenta</h1>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Hola ${user.name} has creado tu cuenta en FinTrack, ya casi esta todo listo, solo debes confirmar tu cuenta.
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Ingresa el código:
                                    </p>
                                    <div style="background-color: #0d1218;">
                                        <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 4rem; text-align: center;">${user.token}</h1>
                                    </div>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Este código expira en 10 minutos
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10pxm0;">
                                        Visita el siguiente enlace:
                                    </p>
                                    <a href='${process.env.FRONTEND_URL}/auth/confirm-account?email=${user.email}' style="background-color: #61a6fb; font-family: ui-sans-serif, system-ui, sans-serif; text-decoration: none; color: white; padding: 1rem 2rem; border-radius: 0.5rem; font-size: 1.1rem; display: inline-block; margin-top: 20px;">
                                        Confirmar cuenta
                                    </a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </body>
                </html>
            `
        })
    }

    sendPasswordResetTokenEmail = async (user: Email) => {
        const info = await transporter.sendMail({
            from: `FinTrack <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: 'FinTrack - Reestablece tu contraseña',
            text: 'FinTrack - Reestablece tu contraseña',
            html: 
            `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="background-color: #172554;">
                    <table style="width: 100%; max-width: 600px; margin: 0 auto;">
                        <thead>
                            <tr>
                                <th>FOTO TT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="padding: 30px 40px; text-align: center;">
                                    <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 3rem; text-align: center; margin: 20px 0;">Reestablece tu contraseña</h1>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Hola ${user.name} has solicitado reestablecer tu contraseña.
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Ingresa el código:
                                    </p>
                                    <div style="background-color: #0d1218;">
                                        <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 4rem; text-align: center;">${user.token}</h1>
                                    </div>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Este código expira en 10 minutos
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10pxm0;">
                                        Visita el siguiente enlace:
                                    </p>
                                    <a href='${process.env.FRONTEND_URL}/auth/new-password?email=${user.email}' style="background-color: #61a6fb; font-family: ui-sans-serif, system-ui, sans-serif; text-decoration: none; color: white; padding: 1rem 2rem; border-radius: 0.5rem; font-size: 1.1rem; display: inline-block; margin-top: 20px;">
                                        Reestablecer contraseña
                                    </a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </body>
                </html>
            `
        })
    }

    sendRequestNewTokenEmail = async (user: Email) => {
        const info = await transporter.sendMail({
            from: `FinTrack <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: 'FinTrack - Nuevo código',
            text: 'FinTrack - Nuevo código',
            html: 
            `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="background-color: #172554;">
                    <table style="width: 100%; max-width: 600px; margin: 0 auto;">
                        <thead>
                            <tr>
                                <th>FOTO TT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="padding: 30px 40px; text-align: center;">
                                    <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 3rem; text-align: center; margin: 20px 0;">Nuevo código</h1>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Hola ${user.name} has solicitado un nuevo código ${ user.type === 'confirmation' ? 'para confirmar tu cuenta' : 'para reestablecer tu contraseña' }.
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Ingresa el código:
                                    </p>
                                    <div style="background-color: #0d1218;">
                                        <h1 style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 900; font-size: 4rem; text-align: center;">${user.token}</h1>
                                    </div>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10px 0;">
                                        Este código expira en 10 minutos
                                    </p>
                                    <p style="font-family: ui-sans-serif, system-ui, sans-serif; color: #FFF; font-weight: 400; font-size: 1.2rem; text-align: center; margin: 10pxm0;">
                                        Visita el siguiente enlace:
                                    </p>
                                    ${ user.type === 'confirmation' ?
                                        `
                                            <a href='${process.env.FRONTEND_URL}/auth/confirm-account?email=${user.email}' style="background-color: #61a6fb; font-family: ui-sans-serif, system-ui, sans-serif; text-decoration: none; color: white; padding: 1rem 2rem; border-radius: 0.5rem; font-size: 1.1rem; display: inline-block; margin-top: 20px;">
                                                Confirmar cuenta
                                            </a>` : 
                                        `
                                            <a href='${process.env.FRONTEND_URL}/auth/new-password?email=${user.email}' style="background-color: #61a6fb; font-family: ui-sans-serif, system-ui, sans-serif; text-decoration: none; color: white; padding: 1rem 2rem; border-radius: 0.5rem; font-size: 1.1rem; display: inline-block; margin-top: 20px;">
                                                Reestablecer contraseña
                                            </a>
                                        ` 
                                    }
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </body>
                </html>
            `
        })
    }
}
