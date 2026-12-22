import {
    CanActivate,
    ExecutionContext,
    Injectable,
    ForbiddenException
} from '@nestjs/common';
import {Reflector} from '@nestjs/core';
import { ROLES_KEY } from './auth.decorators.js';
import {ROLES} from "../user/enums/user-roles.enum.js";


@Injectable()
class RolesGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector
    ){}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const roles = await this.reflector.getAllAndOverride(ROLES_KEY,
            [context.getHandler(),context.getClass()]
        )
        if (!roles){
            return true;
        } else {
            const user = context.switchToHttp().getRequest().user;
            if (!user || !roles.includes(user.role)) {
                throw new ForbiddenException('The access is denied')
            }
            return true;
        }
    }
}
export default RolesGuard;