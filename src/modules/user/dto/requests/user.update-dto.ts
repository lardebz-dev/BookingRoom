import {PartialType} from '@nestjs/mapped-types';
import { UserSaveDto } from './user.save-dto.js';

export class UserUpdateDto extends PartialType(UserSaveDto){};