import {Module} from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import { AuthService } from './auth.service.js';
import AuthController from './auth.controller.js';
import { UsersModule } from '../user/user.module.js';
import AuthGuard from './auth.guard.js';
import RolesGuard from './roles.guard.js';

@Module({
    imports: [UsersModule,JwtModule.register({
        secret: process.env.SECRET_KEY,
        signOptions: {
            expiresIn: '1Y',
        }
    })],
    providers:[AuthService, AuthGuard, RolesGuard],
    controllers: [AuthController],
    exports:[JwtModule, AuthModule]
})
export class AuthModule{}