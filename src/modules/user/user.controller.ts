import { Controller, Get, Put,
        Param, ParseIntPipe,
        Query,Post,Body,
        Patch,Delete,
        HttpCode,HttpStatus,
        ParseEnumPipe
    } from '@nestjs/common';
import {UsersService} from './user.service.js';
import { UserDto } from './dto/responses/users.dto.js';
import { UserSaveDto } from './dto/requests/user.save-dto.js';
import { UserUpdateDto } from './dto/requests/user.update-dto.js';
import {User} from './user.entity.js';
import { ROLES } from './enums/user-roles.enum.js';
import { Public, Roles } from '../auth/auth.decorators.js';
import {ApiBearerAuth} from '@nestjs/swagger';


@ApiBearerAuth()
@Controller('users')
export class UsersController {
    constructor(
    private readonly userService: UsersService,
) {}
@Roles(ROLES.ADMIN,ROLES.AGENT)
@Get()
getAllUsers():Promise<UserDto[]>{
return this.userService.getAllUsers();
}
//________________________________________________________________________________________

@Get('active')
getAllActiveUsers(): Promise<UserDto[]>{
    return this.userService.getAllActiveUsers();
// _________________________________________________________________________________________
}


@Get(':id')
async getUserEntityById(
    @Param('id', ParseIntPipe) id: number,
): Promise<UserDto> {
    const user = await this.userService.getUserById(id);
    return user;
}

@Public()
@Post()
async createUser(@Body() userNew: UserSaveDto): Promise<UserDto> {
    return  await this.userService.createUser(userNew);
} // ________________________________________________________________________________
// @Patch(':id')
// updateUser(@Param('id', ParseIntPipe) id: number, @Body() userUpdate: UserUpdateDto): Promise<UserDto> {
//     return this.userService.updateUser(id,userUpdate )
// }
@Delete(':id')
deleteUser(@Param('id', ParseIntPipe) id: number):Promise <void>{
    return this.userService.deleteUserById(id)
}
@Patch(':id/restore')
restoreUser(@Param('id', ParseIntPipe) id: number):Promise <UserDto>{
    return this.userService.restoreUserById(id)
}

@Put(':id/set_role/:role')
@HttpCode(HttpStatus.NO_CONTENT)
async setRoleToActiveUser(
    @Param('id',ParseIntPipe) id: number,
    @Param('role',new ParseEnumPipe(ROLES)) role: ROLES 
): Promise<void> {
    await this.userService.setRole(id,role);
}

@Patch(':id/update')
@HttpCode(HttpStatus.NO_CONTENT)
async updateUserRequest(
    @Param('id',ParseIntPipe) id: number,
    @Body() userUpdateDto:UserUpdateDto
): Promise<void> {
    await this.userService.updateUser(id, userUpdateDto);
}

}