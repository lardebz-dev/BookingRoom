import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException
} from '@nestjs/common';
import {Reflector} from '@nestjs/core';
import {JwtService} from '@nestjs/jwt';
import {PUBLIC_KEY} from './auth.decorators.js';
import { UsersService } from '../user/user.service.js';


@Injectable()
class AuthGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService
    ){}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY,
            [context.getHandler(),context.getClass()]
        );
        if (isPublic){
            console.log('The route is public')
            
            return true;
        } else {
            console.log('Bin ich hier gelandet?');
            const request = context.switchToHttp().getRequest();
            const token: string|null = request.headers?.authorization?.split(' ')[1];
            if(!token){
                throw new UnauthorizedException('Token is missing');
            }
            try {
                const payload = await this.jwtService.verifyAsync(token);
                const entity = await this.usersService.getActiveEntityById(payload.sub);
                const {password, active, ...rest} = entity;
                console.log(rest);
                request.user = rest;
                return true;
            } catch(error){
                throw new UnauthorizedException('Token is expired or invalid');
            }
        }
    }
}

export default AuthGuard;