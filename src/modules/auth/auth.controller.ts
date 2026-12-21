import {Body, Controller, Post, UseGuards,} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginRequestDto, LoginResponseDto } from './dto/index.js';
import { Public } from './auth.decorators.js';
import AuthGuard from './auth.guard.js';


@Controller('auth')

class AuthController{
    constructor(
        private readonly authService: AuthService,
    ){}
    @Public()
    
    @Post('login')
    async login(@Body() loginRequestDto: LoginRequestDto): Promise<LoginResponseDto>{
        console.log('Bin ich überhaupt da?');
        return this.authService.login(loginRequestDto);
    }
}
export default AuthController