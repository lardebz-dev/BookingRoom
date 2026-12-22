import { Injectable } from "@nestjs/common";
import {Room} from './room.entity.js';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository,FindOptionsWhere } from "typeorm";
// FindOptionsWhere<Room> — это готовый тип TypeORM, подсказывает TypeScript, какие поля сущности Room
//  можно указать в условиях поиска и какие значения для них допустимы.



@Injectable()
class RoomsRepository{
    constructor (
        @InjectRepository(Room)
        private readonly repository:Repository<Room>){}
// createRoom() → POST /rooms
// updateRoom() → PATCH /rooms/:id
// setBookingStatus() → вызывается из BookingsService при бронировании и отмене.
async save(room: Room): Promise<Room> {
    return this.repository.save(room);
}
// getRoomEntityId() загружает комнату для GET /rooms/:id,
// обновления, удаления и операций бронирования.

async findById(id: number): Promise<Room | null> {
  return this.repository.findOne({
    where: { id },
 });
}
// getRoomsSearch() в GET /rooms/search
// и GET /rooms/management/search
// FindOptionsWhere<Room>  <Room> говорит TypeScript, из какой сущности брать названия полей и их типы. 
async findBySearch(where: FindOptionsWhere<Room>): Promise<Room[]> {
    return this.repository.find({ where });
}
// getRoomByNumber() в GET /rooms/byNumber?roomNumber=923A 
// createRoom() и updateRoom() проверяют, свободен ли номер.
async findByNumber(number:string): Promise<Room | null> {
  return this.repository.findOneBy({ number });
}
// deleteRoomById() в DELETE /rooms/:id
// Сервис вызывает этот метод после проверки, что комната свободна.
async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}

export { RoomsRepository};
// - @Injectable() относится ко всему классу RoomsRepository. После регистрации в providers NestJS сможет передать экземпляр этого класса, например, в RoomsService.
// - @InjectRepository(Room) относится к одному параметру конструктора. Он указывает, что в этот параметр нужно передать готовый репозиторий TypeORM для Room.
// Получается цепочка RoomsService → твой RoomsRepository → репозиторий



// async findAllBooked(): Promise<Room[]> {
//     return this.repository.find({
//     where: { isBooked: true },
//     });
// }
// async findAllFree(): Promise<Room[]> {
//     return this.repository.find({
//     where: { isBooked: false },
//     });
// }
// ###########################################
// findFreeByType(type: TYPE): Promise<Room[]> {
//   return this.repository.find({
//     where: { isBooked: false, type },
//   });
// }
// async findFreeByNumberOfRooms(numberOfRooms:number): Promise<Room[]> {
//   return this.repository.find({
//     where: { isBooked: false,  numberOfRooms },
//   });
// }
// findFreeByTypeAndNumberOfRooms(type: TYPE, numberOfRooms:number): Promise<Room[]> {
//   return this.repository.find({
//     where: { isBooked: false, type,numberOfRooms },
//   });
// }





