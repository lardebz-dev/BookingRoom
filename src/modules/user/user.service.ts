import {Injectable, ConflictException } from "@nestjs/common";
import {User} from './user.entity.js';
import {UsersRepository} from './user.repository.js';
import { UserDto } from "./dto/responses/users.dto.js";
import {UsersMapper} from './dto/users.mapper.js';
import {UserSaveDto} from "./dto/requests/user.save-dto.js";
import {UserUpdateDto} from "./dto/requests/user.update-dto.js";
import {Room} from '../room/room.entity.js'
import * as bcrypt from 'bcrypt';
import { EntityNotFoundException,
        EntityAlreadyExistsException,} from '../../exceptions/index.js';

@Injectable()
export class UsersService{
    constructor (private readonly repository:UsersRepository,
                private readonly mapper: UsersMapper,
                ){}
async createUser(userSaveDto: UserSaveDto): Promise<UserDto> {

    const existingEmail = await this.repository.findByEmail(userSaveDto.email);
    if (existingEmail) {
        throw new EntityAlreadyExistsException('User', 'email', userSaveDto.email);
    }
    const existingPhone = await this.repository.findByPhone(userSaveDto.phone);
    if (existingPhone) {
    throw new EntityAlreadyExistsException('User', 'phone', userSaveDto.phone);
    }

    const user = await this.mapper.mapDtoToEntity(userSaveDto);
    const savedUser = await this.repository.save(user);

    return this.mapper.mapEntityToDto(savedUser);
}

async getAllUsers(): Promise<UserDto[]> {
    const allUsers = await this.repository.findAllUsers();
    return this.mapper.mapEntityListToDtoList(allUsers);
    }
async getAllActiveUsers():Promise<UserDto[]>{
    const allActiveUsers = await this.repository.findAllActiveUsers();
    return this.mapper.mapEntityListToDtoList(allActiveUsers);
    }
async getByPhone(phone:string):Promise<UserDto>{
    const userByPhone = await this.repository.findByPhone(phone);
    if (userByPhone === null){
        throw new EntityNotFoundException('User', 'phone', phone)
    }
    return this.mapper.mapEntityToDto(userByPhone);
}

async getByEmail(email:string):Promise<UserDto>{
    const userByEmail = await this.repository.findByEmail(email);
    if (userByEmail === null){
         throw new EntityNotFoundException('User', 'email', email)
    }
    return this.mapper.mapEntityToDto(userByEmail);
}
async getUserById(id: number): Promise<User> {
    const userById = await this.repository.findById(id);
    if (userById === null) {
         throw new EntityNotFoundException('User', 'id', id)
    }
    return userById;
}

async getUserByName(name: string): Promise<UserDto[]> {
    const usersByName = await this.repository.findByName(name);
    return this.mapper.mapEntityListToDtoList(usersByName);
}

async getUserByRoomNumber(roomNumber:string):Promise<UserDto>{
    const userByRoomId = await this.repository.findByRoomNumber(roomNumber);
    if (!userByRoomId){
         throw new EntityNotFoundException('User', 'number of room', roomNumber)
    }
    return this.mapper.mapEntityToDto(userByRoomId);

}
async updateUser(id: number, updateDto: UserUpdateDto): Promise<UserDto>{
    const updateUser = await this.getUserById (id);
    ///update email
    if (
    updateDto.email !== undefined &&
    updateDto.email !== updateUser.email
    ) {
    const userWithNewEmail = await this.repository.findByEmail(updateDto.email);
    if (userWithNewEmail) {
        throw new EntityAlreadyExistsException('User','email',updateDto.email);
    }
    updateUser.email = updateDto.email;
    }

    ////update name
     if (updateDto.name !== undefined){
        updateUser.name = updateDto.name;}
    ////update phone
     if (updateDto.phone !== undefined && 
        updateDto.phone !== updateUser.phone
    ) {
    const userWithNewPhone = await this.repository.findByPhone(updateDto.phone);
    if (userWithNewPhone) {
        throw new EntityAlreadyExistsException('User','phone',updateDto.phone);
    }
        updateUser.phone = updateDto.phone;}
    
    ////update password
    
     if (updateDto.password !== undefined){
        updateUser.password = await bcrypt.hash(updateDto.password, 10);

    }
    const savedUser = await this.repository.save(updateUser);

    return this.mapper.mapEntityToDto(savedUser);

}

async deleteUserById(id:number):Promise<void>{
    const deletedUser = await this.getUserById(id);
    deletedUser.active = false;
    await this.repository.save(deletedUser);


}
async restoreUserById(id:number):Promise<UserDto>{
    const restoreUser = await this.getUserById(id);
    if (restoreUser.active === true){
        throw new ConflictException('User already active.');
    }
    restoreUser.active = true;
    await this.repository.save(restoreUser);
    return this.mapper.mapEntityToDto(restoreUser)
}

async getUserDtoById(id: number): Promise<UserDto> {
    const user = await this.getUserById(id);
    return this.mapper.mapEntityToDto(user);
}


async assignRoom(userId: number, room: Room | null): Promise<void> {
    const user = await this.getUserById(userId);
    user.room = room;
    await this.repository.save(user);
}

}
