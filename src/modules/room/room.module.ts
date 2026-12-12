
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {Room} from './room.entity.js'
import {User} from '../user/user.entity.js'
import {RoomsRepository} from './room.repository.js'

@Module({
  imports: [TypeOrmModule.forFeature([Room])],
  providers: [RoomsRepository],
})

export class RoomsModule{}
