import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from "@nestjs/jwt";
import {LoginRequestDto,LoginResponseDto} from './dto/index.js';
import { UsersService } from '../user/user.service.js';
import { User } from '../user/user.entity.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService{
    constructor(
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService 
    ){}
    async login(loginRequestDto: LoginRequestDto): Promise<LoginResponseDto> {
            const userByEmail = await this.usersService.getActiveUserByEmail(loginRequestDto.email);
            const isPasswordCorrect: boolean = await bcrypt.compare(
                loginRequestDto.password,
                userByEmail.password);
            if (!isPasswordCorrect){
                throw new UnauthorizedException('Incorrect password');
            }
            const token: string = await this.jwtService.signAsync({
                sub: userByEmail.id,
                email: userByEmail.email,
                role: userByEmail.role
            })

            return {access_token: token};

        }
    
}
