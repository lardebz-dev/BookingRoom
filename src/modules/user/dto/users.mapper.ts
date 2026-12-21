import { Injectable } from '@nestjs/common';
import { User } from '../user.entity.js';
import { UserDto } from './responses/users.dto.js';
import {UserSaveDto} from './requests/user.save-dto.js'
import * as bcrypt from 'bcrypt';
import { ROLES } from '../enums/user-roles.enum.js';

@Injectable()
export class UsersMapper {
    mapEntityToDto(entity: User):UserDto {
    const dto = new UserDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.email = entity.email;
    dto.phone = entity.phone;
    dto.room = entity.room;
    return dto;
  };


  async mapDtoToEntity(userSaveDto: UserSaveDto): Promise<User> {
    const user = new User();
    user.name = userSaveDto.name;
    user.email = userSaveDto.email;
    user.phone = userSaveDto.phone;
    user.password = await bcrypt.hash(userSaveDto.password, 10);
    user.active = true;
    user.role = ROLES.CLIENT;
    return user;
};
   mapEntityListToDtoList(entityList: User[]): UserDto[] {
    return entityList.map((entity) => this.mapEntityToDto(entity));
  }
}

