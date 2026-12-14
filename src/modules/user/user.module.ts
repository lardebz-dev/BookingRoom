import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import {UsersRepository} from './user.repository.js'
import {UsersMapper} from './dto/users.mapper.js';
import {UsersService} from './user.service.js'

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersRepository, UsersMapper,UsersService],
})
export class UsersModule {}