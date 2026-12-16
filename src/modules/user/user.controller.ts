import { Controller, Get, 
        Param, ParseIntPipe,
        Query,Post,Body,
        Patch,Delete} from '@nestjs/common';
import {UsersService} from './user.service.js';
import { UserDto } from './dto/responses/users.dto.js';
import { UserSaveDto } from './dto/requests/user.save-dto.js';
import { UserUpdateDto } from './dto/requests/user.update-dto.js';
import {User} from './user.entity.js';



@Controller('users')
export class UsersController {
    constructor(
    private readonly userService: UsersService,
) {}
@Get()
getAllUsers():Promise<UserDto[]>{
return this.userService.getAllUsers();
}

@Get('active')
getAllActiveUsers(): Promise<UserDto[]>{
    return this.userService.getAllActiveUsers();
}
@Get('search')
getUserByName(@Query('name') name:string):Promise<UserDto[]>{
    return this.userService.getUserByName(name);
}
@Get('entity/:id')
async getUserEntityById(
    @Param('id', ParseIntPipe) id: number,
): Promise<Omit<User, 'password'>> {
    const user = await this.userService.getUserById(id);
    const { password: _password, ...userWithoutPassword } = user;

    return userWithoutPassword;
}
@Get(':id')//Принимает запрос с динамическим параметром
getUserById(@Param('id', ParseIntPipe) id: number):Promise <UserDto> { //Извлекает значение параметра из адреса
    return this.userService.getUserDtoById(id)

}
@Get('phone/:phone')
getUserByPhone(@Param('phone') phone:string):Promise<UserDto> {
    return this.userService.getByPhone(phone);
}
@Get('email/:email')
getUserByEmail(@Param('email') email:string):Promise<UserDto>{
    return this.userService.getByEmail(email);
}

@Get('room/:roomNumber')
getUserByroomNumber(@Param('roomNumber') roomNumber:string):Promise<UserDto>{
    return this.userService.getUserByRoomNumber(roomNumber);
}
@Post()
createUser(@Body() userNew: UserSaveDto): Promise<UserDto> {
    return this.userService.createUser(userNew);
}
@Patch(':id')
updateUser(@Param('id', ParseIntPipe) id: number, @Body() userUpdate: UserUpdateDto): Promise<UserDto> {
    return this.userService.updateUser(id,userUpdate )
}
@Delete(':id')
deleteUser(@Param('id', ParseIntPipe) id: number):Promise <void>{
    return this.userService.deleteUserById(id)
}
@Patch(':id/restore')
restoreUser(@Param('id', ParseIntPipe) id: number):Promise <UserDto>{
    return this.userService.restoreUserById(id)
}
}