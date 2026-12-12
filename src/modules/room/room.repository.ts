import { Injectable } from "@nestjs/common";
import {Room} from './room.entity.js';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {TYPE} from './enums/type.enum.js'
@Injectable()
class RoomsRepository{
    constructor (
        @InjectRepository(Room)
        private readonly repository:Repository<Room>){}
async save(room: Room): Promise<Room> {
    return this.repository.save(room);
}
async findAllBooked(): Promise<Room[]> {
    return this.repository.find({
    where: { isBooked: true },
    });
}
async findAllFree(): Promise<Room[]> {
    return this.repository.find({
    where: { isBooked: false },
    });
}

async findFreeByNumberOfRooms(numberOfRooms:number): Promise<Room[]> {
  return this.repository.find({
    where: { isBooked: false,  numberOfRooms },
  });
}

findFreeByType(type: TYPE): Promise<Room[]> {
  return this.repository.find({
    where: { isBooked: false, type },
  });
}
findFreeByTypeAndNumberOfRooms(type: TYPE, numberOfRooms:number): Promise<Room[]> {
  return this.repository.find({
    where: { isBooked: false, type,numberOfRooms },
  });
}
 
async findById(id: number): Promise<Room | null> {
  return this.repository.findOne({
    where: { id },
 });
}

async findByNumber(number:string): Promise<Room | null> {
  return this.repository.findOneBy({ number });
}
async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}

export { RoomsRepository};




