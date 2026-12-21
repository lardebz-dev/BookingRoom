import { Injectable } from "@nestjs/common";
import {User} from './user.entity.js';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
// id
// name
// email
// password
// phone
// room
// active
@Injectable()
class UsersRepository{
    constructor (
        @InjectRepository(User)
        private readonly repository:Repository<User>){}
//cохранение user:
async save(user: User): Promise<User> {
    return this.repository.save(user);
} //___________________________________________________________________________________
//все users
async findAllUsers(): Promise<User[]> {
    return this.repository.find();
}
//вса активные users
async findAllActiveUsers(): Promise<User[]> {
    return this.repository.find({
    where: {active: true },
    });
}
//поиск по номеру телефона
async findByPhone(phone: string): Promise<User | null> {
  return this.repository.findOne({
    where: { phone },
 });
} //__________________________________________________________________________________
//поиск по мейл
async findByEmail(email: string): Promise<User | null> {
  
  const user: User|null = await this.repository.findOne({
    where: { email }});
    
    return user;  //  _________________________________________________________________________________
}
//поиск по имени
async findByName(name: string): Promise<User[]> {
  return this.repository.find({ where: { name } });
}
//поиск по номеру room
async findByRoomNumber(roomNumber: string): Promise<User | null> {
  return this.repository.findOne({
    where: { room: { number: roomNumber } },
  });
}
//поиск по Id
async findById(id: number): Promise<User | null> {
  return this.repository.findOne({
    where: { id },
    relations: { room: true },
 });
}
//удаление 
async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}

export { UsersRepository};
