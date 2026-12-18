import { Injectable } from "@nestjs/common";
import {Room} from './room.entity.js';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository,FindOptionsWhere } from "typeorm";
import {TYPE} from './enums/type.enum.js'
@Injectable()
class RoomsRepository{
    constructor (
        @InjectRepository(Room)
        private readonly repository:Repository<Room>){}
async save(room: Room): Promise<Room> {
    return this.repository.save(room);
}

async findById(id: number): Promise<Room | null> {
  return this.repository.findOne({
    where: { id },
 });
}
findBySearch(where: FindOptionsWhere<Room>): Promise<Room[]> {
    return this.repository.find({ where });
}

async findByNumber(number:string): Promise<Room | null> {
  return this.repository.findOneBy({ number });
}
async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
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
}

export { RoomsRepository};

// - @Injectable() относится ко всему классу RoomsRepository. После регистрации в providers NestJS сможет передать экземпляр этого класса, например, в RoomsService.
// - @InjectRepository(Room) относится к одному параметру конструктора. Он указывает, что в этот параметр нужно передать готовый репозиторий TypeORM для Room.
// Получается цепочка RoomsService → твой RoomsRepository → репозиторий


