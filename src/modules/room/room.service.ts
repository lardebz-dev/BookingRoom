import {Injectable, ConflictException, NotFoundException } from "@nestjs/common";
import {Room} from './room.entity.js';
import {RoomsRepository} from './room.repository.js';
import { RoomDto } from "./dto/responses/rooms.dto.js";
import {RoomsMapper} from './dto/dto.mapper.js';
import {RoomSaveDto} from "./dto/requests/room.save-dto.js";
import {RoomUpdateDto} from "./dto/requests/room.update-dto.js";
import { TYPE } from "./enums/type.enum.js";


@Injectable()
export class RoomsService{
    constructor (private readonly repository:RoomsRepository,
                private readonly mapper: RoomsMapper,
                ){}
// Create a room / Создание комнаты
async createRoom(room:RoomSaveDto):Promise<RoomDto>{
    const existingNumber = await this.repository.findByNumber(room.number);
    

    if (existingNumber) {
        // TODO: Replace with EntitySaveException
        throw new ConflictException('Number of room already exists');
    }
    // Convert DTO to Entity / Преобразование DTO в Entity
    const roomsEntity = this.mapper.mapDtoToEntity(room);
    // Save to database / Сохранение в БД
    const savedRoom = await this.repository.save(roomsEntity);
    // Convert Entity to DTO / Преобразование Entity в DTO
    return this.mapper.mapEntityToDto(savedRoom);    
}
async getAllBooked(): Promise<RoomDto[]>{
    const allBooked = await this.repository.findAllBooked();
    return this.mapper.mapEntityListToDtoList(allBooked);
}
async getAllFree(): Promise<RoomDto[]>{
    const allFree = await this.repository.findAllFree();
    return this.mapper.mapEntityListToDtoList(allFree);
}
async getFreeByNumberOfRooms(numberOfRooms: number): Promise<RoomDto[]> {
    const freeRooms = await this.repository.findFreeByNumberOfRooms(numberOfRooms);
    return this.mapper.mapEntityListToDtoList(freeRooms);
    };
async getFreeByType(type:TYPE): Promise<RoomDto[]> {
    const freeRooms = await this.repository.findFreeByType(type);
    return this.mapper.mapEntityListToDtoList(freeRooms);
    };
async getFreeByTypeAndNumberOfRooms(type:TYPE,numberOfRooms:number): Promise<RoomDto[]> {
    const freeRooms = await this.repository.findFreeByTypeAndNumberOfRooms(type,numberOfRooms);
    return this.mapper.mapEntityListToDtoList(freeRooms);
    };
async getRoomEntityId(id:number): Promise<Room> {
    const room = await this.repository.findById(id);
    if (room === null){
        // TODO: Replace with EntityNotFoundException
        throw new NotFoundException(`Room with id ${id} was not found`)
    }
    return room;}
async getRoomByNumber(number:string): Promise<RoomDto> {
    const room = await this.repository.findByNumber(number);
    if (room === null){
        // TODO: Replace with EntityNotFoundException
        throw new NotFoundException(`Room with number ${number} was not found`)
    }
    return this.mapper.mapEntityToDto(room);

}
// 2. Модуль Room (Комната)
// id
// number
// numberOfRooms
// type (STANDART, PREMIUM, LUX)
// pricePerNight
// isBooked
async updateRoom(id:number, roomUpdate:RoomUpdateDto): Promise<RoomDto> {
    const room = await this.getRoomEntityId(id);

if (
    roomUpdate.number !== undefined &&
    roomUpdate.number !== room.number
) {
    const existRoom = await this.repository.findByNumber(roomUpdate.number);

    if (existRoom !== null) {
        // TODO: Replace with EntityUpdateException
        throw new ConflictException('Room number already exists');
    }

    room.number = roomUpdate.number;
}
if (roomUpdate.numberOfRooms !== undefined) {
    room.numberOfRooms = roomUpdate.numberOfRooms;
}
if (roomUpdate.type !== undefined) {
    room.type = roomUpdate.type;
}
if (roomUpdate.pricePerNight !== undefined){
    room.pricePerNight = roomUpdate.pricePerNight;
}
const savedRoom = await this.repository.save(room);
return this.mapper.mapEntityToDto(savedRoom);

}
async deleteRoomById(id:number):Promise<void>{
    const room = await this.getRoomEntityId(id);
    if (room.isBooked){
        // TODO: Replace with EntityDeleteException
    throw new ConflictException('A booked room cannot be deleted');
    }
    await this.repository.deleteById(id);
}
}
