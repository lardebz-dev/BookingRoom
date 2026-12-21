import {Injectable, ConflictException, HttpException, HttpStatus } from "@nestjs/common";
import {User} from './user.entity.js';
import {UsersRepository} from './user.repository.js';
import { UserDto } from "./dto/responses/users.dto.js";
import {UsersMapper} from './dto/users.mapper.js';
import {UserSaveDto} from "./dto/requests/user.save-dto.js";
import {UserUpdateDto} from "./dto/requests/user.update-dto.js";
import {Room} from '../room/room.entity.js';
import * as bcrypt from 'bcrypt';
import { EntityNotFoundException,
        EntityAlreadyExistsException,
        EntityDeleteException,} from '../../exceptions/index.js';
import { EntitiesNotFoundException } from "../../exceptions/entity-not-found.exception.js";
import { ROLES } from "./enums/user-roles.enum.js";
import { EntityUpdateException } from "../../exceptions/entity-update.exception.js";

@Injectable()
export class UsersService{
    constructor (private readonly repository:UsersRepository,
                private readonly mapper: UsersMapper,
                ){}
                
async createUser(userSaveDto: UserSaveDto): Promise<UserDto> {

    const entityByEmail = await this.repository.findByEmail(userSaveDto.email);
    if (entityByEmail) {
        throw new EntityAlreadyExistsException('User', 'email', userSaveDto.email);
    }
    const entityByPhone = await this.repository.findByPhone(userSaveDto.phone);
    if (entityByPhone) {
    throw new EntityAlreadyExistsException('User', 'phone', userSaveDto.phone);
    }

    const user = await this.mapper.mapDtoToEntity(userSaveDto);
    const savedUser = await this.repository.save(user);

    return this.mapper.mapEntityToDto(savedUser);
} //________________________________________________________________________________________

async getAllUsers(): Promise<UserDto[]> {
    const allUsers = await this.repository.findAllUsers();
    if (allUsers.length === 0) {
        throw new EntitiesNotFoundException("user");
    }
    return this.mapper.mapEntityListToDtoList(allUsers);
    }
//___________________________________________________________________________________________
async getAllActiveUsers():Promise<UserDto[]>{
    const allActiveUsers = await this.repository.findAllActiveUsers();
    if (allActiveUsers.length === 0){
        throw new EntitiesNotFoundException('user');
    }
    return this.mapper.mapEntityListToDtoList(allActiveUsers);
    }
//_____________________________________________________________________________________________
async getByPhone(phone:string):Promise<UserDto>{
    const userByPhone = await this.repository.findByPhone(phone);
    if (userByPhone === null){
        throw new EntityNotFoundException('User', 'phone', phone)
    }
    return this.mapper.mapEntityToDto(userByPhone);
}

async getActiveUserByEmail(email:string):Promise<User>{
    
    const userByEmail = await this.repository.findByEmail(email);
    if (!userByEmail || !userByEmail.active){
         throw new EntityNotFoundException('User', 'email', email)
    }
    return userByEmail;
}
async getEntityById(id: number): Promise<User>{
    const entityById = await this.repository.findById(id);
    if (!entityById) {
         throw new EntityNotFoundException('User', 'id', id)
    }
    return entityById; 
}
async getActiveEntityById(id: number): Promise<User>{
    const entity: User = await this.getEntityById(id);
    if (!entity.active){
        throw new EntityNotFoundException("User","id",id);
    }
    return entity;
} 


async getUserById(id: number): Promise<UserDto> {
    const entityById = await this.getEntityById(id);
    
    return this.mapper.mapEntityToDto(entityById);
}
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!11
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!11


async getUserByRoomNumber(roomNumber:string):Promise<UserDto>{
    const userByRoomId = await this.repository.findByRoomNumber(roomNumber);
    if (!userByRoomId){
         throw new EntityNotFoundException('User', 'number of room', roomNumber)
    }
    return this.mapper.mapEntityToDto(userByRoomId);

}
// async updateUser(id: number, updateDto: UserUpdateDto): Promise<UserDto>{
//     const updateUser = await this.getUserById (id);
//     ///update email
//     if (
//     updateDto.email !== undefined &&
//     updateDto.email !== updateUser.email
//     ) {
//     const userWithNewEmail = await this.repository.findByEmail(updateDto.email);
//     if (userWithNewEmail) {
//         throw new EntityAlreadyExistsException('User','email',updateDto.email);
//     }
//     updateUser.email = updateDto.email;
//     }

//     ////update name
//      if (updateDto.name !== undefined){
//         updateUser.name = updateDto.name;}
//     ////update phone
//      if (updateDto.phone !== undefined && 
//         updateDto.phone !== updateUser.phone
//     ) {
//     const userWithNewPhone = await this.repository.findByPhone(updateDto.phone);
//     if (userWithNewPhone) {
//         throw new EntityAlreadyExistsException('User','phone',updateDto.phone);
//     }
//         updateUser.phone = updateDto.phone;}
    
//     //update password
    
//      if (updateDto.password !== undefined){
//         updateUser.password = await bcrypt.hash(updateDto.password, 10);

//     }
//     const savedUser = await this.repository.save(updateUser);

//     return this.mapper.mapEntityToDto(savedUser);

// }

async deleteUserById(id:number):Promise<void>{
    const entity = await this.getEntityById(id);
    if (!entity.active){
        throw new EntityDeleteException("user",'undefined','undefined','undefined', id)
    }
    entity.active = false;
    await this.repository.save(entity);
}
async setRole(id: number, role: ROLES): Promise<void>{
    const entity: User = await this.getActiveEntityById(id);
    if (entity.role === role) {
        throw new EntityUpdateException(`User with id ${id} already has role ${role}`);
    }
    entity.role = role;
    await this.repository.save(entity);

}
async restoreUserById(id:number):Promise<UserDto>{
    const restoreUser = await this.getEntityById(id);
    if (restoreUser.active === true){
        throw new ConflictException('User already active.');
    }
    restoreUser.active = true;
    await this.repository.save(restoreUser);
    return this.mapper.mapEntityToDto(restoreUser)
}

// async getUserDtoById(id: number): Promise<UserDto> {
//     const user = await this.getUserById(id);
//     return this.mapper.mapEntityToDto(user);
// }


async assignRoom(userId: number, room: Room | null): Promise<void> {
    const user = await this.getEntityById(userId);
    user.room = room;
    await this.repository.save(user);
}

async updateUser(id: number, userUpdateDto: UserUpdateDto): Promise<void>{
    const entity: User = await this.getActiveEntityById(id);
    const {password, ...dataToUpdate} = userUpdateDto;
    if (password){
        throw new HttpException(`The password cannot be charged!`,HttpStatus.FORBIDDEN);
    }
    Object.assign(entity,dataToUpdate);
    await this.repository.save(entity);
}

}
