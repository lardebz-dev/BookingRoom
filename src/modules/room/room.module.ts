
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {Room} from './room.entity.js';
import {User} from '../user/user.entity.js'
import {RoomsRepository} from './room.repository.js';
import {RoomsService} from './room.service.js';
import {RoomsMapper} from './dto/dto.mapper.js'

@Module({
  imports: [TypeOrmModule.forFeature([Room])],
  providers: [RoomsRepository,RoomsService,RoomsMapper],
})

export class RoomsModule{}
