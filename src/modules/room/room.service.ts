import {Injectable, NotFoundException } from "@nestjs/common";
import {Room} from './room.entity.js';
import {RoomsRepository} from './room.repository.js';
import { RoomDto } from "./dto/responses/rooms.dto.js";
import {RoomsMapper} from './dto/dto.mapper.js';
import {RoomSaveDto} from "./dto/requests/room.save-dto.js";
import {RoomUpdateDto} from "./dto/requests/room.update-dto.js";
import { EntityNotFoundException,
        EntityAlreadyExistsException,
        EntityDeleteException} from '../../exceptions/index.js';
import {FindOptionsWhere} from 'typeorm';
import { RoomSearchDto } from './dto/requests/room.search-dto.js';



@Injectable()
export class RoomsService{
    constructor (private readonly repository:RoomsRepository,
                private readonly mapper: RoomsMapper,
                ){}
//// RoomsController.createRoom() — POST /rooms. Create a room / Создание комнаты
async createRoom(room:RoomSaveDto):Promise<RoomDto>{
    const existingNumber = await this.repository.findByNumber(room.number);
    

    if (existingNumber) {
        throw new EntityAlreadyExistsException('Room', 'number', room.number);
    }
    // Convert DTO to Entity / Преобразование DTO в Entity
    const roomsEntity = this.mapper.mapDtoToEntity(room);
    // Save to database / Сохранение в БД
    const savedRoom = await this.repository.save(roomsEntity);
    // Convert Entity to DTO / Преобразование Entity в DTO
    return this.mapper.mapEntityToDto(savedRoom);    
}

//  Вызывается из updateRoom(), deleteRoomById() и setBookingStatus().
//  BookingsService.bookRoom() тоже использует этот метод для загрузки комнаты.
async getRoomEntityId(id: number): Promise<Room> {
    const room = await this.repository.findById(id);

    if (room === null) {
        throw new EntityNotFoundException('Room', 'id', id);
    }

    return room;
}

// RoomsController.getRoomByNumber() — поиск только по номеру комнаты
async getRoomByNumber(number:string): Promise<RoomDto> {
    const room = await this.repository.findByNumber(number);
    if (room === null){
        throw new EntityNotFoundException('Room', 'number of room', number)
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
 // RoomsController.getSearch() — GET /rooms/search, для клиентов
// RoomsController.getRoomsForManagement() — GET /rooms/management/search.
// все поля можно выбрать опционально
async getRoomsSearch(query: RoomSearchDto): Promise<RoomDto[]> {
    const where: FindOptionsWhere<Room> = {};

    if (query.number !== undefined) {
        where.number = query.number;
    }

    if (query.numberOfRooms !== undefined) {
        where.numberOfRooms = Number(query.numberOfRooms);
    }

    if (query.type !== undefined) {
        where.type = query.type;
    }
    if (query.pricePerNight !== undefined) {
    where.pricePerNight = Number(query.pricePerNight);
}

    if (query.isBooked !== undefined) {
        where.isBooked = query.isBooked === 'true';
    }
// Репозиторий выполняет поиск, маппер готовит список для ответа.
    const rooms = await this.repository.findBySearch(where);
    if (rooms.length === 0) {
    throw new NotFoundException('Комнаты с заданными параметрамы не найдены');
}
    return this.mapper.mapEntityListToDtoList(rooms);
}
 // RoomsController.updateRoom() — PATCH /rooms/:id
async updateRoom(id:number, roomUpdate:RoomUpdateDto): Promise<RoomDto> {
    const room = await this.getRoomEntityId(id);
// ПРИМЕР: Если клиент прислал JSON без поля pricePerNight, 
// то при обращении к roomUpdate.pricePerNight JavaScript вернёт undefined

if (
    roomUpdate.number !== undefined &&
    roomUpdate.number !== room.number
) {
    // Проверяем уникальность номера, если клиент передал новый номер.
    const existRoom = await this.repository.findByNumber(roomUpdate.number);

    if (existRoom !== null) {
        throw new EntityAlreadyExistsException('Room', 'number', roomUpdate.number);
    }

    room.number = roomUpdate.number;
}
// Обновляем только поля, которые пришли в теле запроса.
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
// RoomsController.deleteRoomById() — DELETE /rooms/:id.
//удаление комнаты по id
async deleteRoomById(id:number):Promise<void>{
    const room = await this.getRoomEntityId(id);
    // Удаление разрешено только для свободной комнаты.
    if (room.isBooked){
    throw new  EntityDeleteException('Room', 'id', id, 'Room is booked.');
    }
    await this.repository.deleteById(id);
}
// BookingsService передаёт true при бронировании и false при отмене.
async setBookingStatus(id: number, isBooked: boolean): Promise<void> {
    const room = await this.getRoomEntityId(id);

    room.isBooked = isBooked;

    await this.repository.save(room);
}
}
// async getFreeByNumberOfRooms(numberOfRooms: number): Promise<RoomDto[]> {
//     const freeRooms = await this.repository.findFreeByNumberOfRooms(numberOfRooms);
//     return this.mapper.mapEntityListToDtoList(freeRooms);
//     };
// async getFreeByType(type:TYPE): Promise<RoomDto[]> {
//     const freeRooms = await this.repository.findFreeByType(type);
//     return this.mapper.mapEntityListToDtoList(freeRooms);
//     };
// async getFreeByTypeAndNumberOfRooms(type:TYPE,numberOfRooms:number): Promise<RoomDto[]> {
//     const freeRooms = await this.repository.findFreeByTypeAndNumberOfRooms(type,numberOfRooms);
//     return this.mapper.mapEntityListToDtoList(freeRooms);
//     };
// async getAllBooked(): Promise<RoomDto[]>{
//     const allBooked = await this.repository.findAllBooked();
//     return this.mapper.mapEntityListToDtoList(allBooked);
// }
// async getAllFree(): Promise<RoomDto[]>{
//     const allFree = await this.repository.findAllFree();
//     return this.mapper.mapEntityListToDtoList(allFree);
// }
