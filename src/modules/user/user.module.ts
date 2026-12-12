import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import {UsersRepository} from './user.repository.js'

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersRepository],
})
export class UsersModule {}