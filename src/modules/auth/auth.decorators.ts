import {SetMetadata} from '@nestjs/common';
import { ROLES } from '../user/enums/user-roles.enum.js';
export const PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(PUBLIC_KEY,true);

export const ROLES_KEY = 'roles';
export const Roles = (...roles: ROLES[]) => SetMetadata(ROLES_KEY,roles);