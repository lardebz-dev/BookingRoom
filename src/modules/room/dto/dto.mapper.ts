import { Injectable } from '@nestjs/common';
import { Room } from '../room.entity.js';
import { RoomDto } from './responses/rooms.dto.js'
import {RoomSaveDto} from './requests/room.save-dto.js'

@Injectable()
export class RoomsMapper {
    mapEntityToDto(entity: Room):RoomDto {
    const dto = new RoomDto();
    dto.id = entity.id;
    dto.number = entity.number;
    dto.numberOfRooms = entity.numberOfRooms;
    dto.pricePerNight = entity.pricePerNight;
    dto.type = entity.type;
    dto.isBooked = entity.isBooked;
    return dto;
  };


    mapDtoToEntity(roomSaveDto: RoomSaveDto): Room {
    const room = new Room();
    room.number = roomSaveDto.number;
    room.numberOfRooms = roomSaveDto.numberOfRooms ?? 1;
    // Если клиент передал количество комнат, используется его значение. Если значение отсутствует, 
    // устанавливается 1. 
    // Другой вариант — присваивать поле только при наличии значения, позволяя БД применить default.
    room.pricePerNight = roomSaveDto.pricePerNight;
    room.type= roomSaveDto.type;
    return room;
};
   mapEntityListToDtoList(entityList: Room[]): RoomDto[] {
    return entityList.map((room) => this.mapEntityToDto(room));
  }
}