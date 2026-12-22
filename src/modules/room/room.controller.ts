import { Controller, Get, 
        Param, ParseIntPipe,ParseEnumPipe,
        Query,Post,Body,
        Patch,Delete,UseGuards} from '@nestjs/common';
import {RoomsService} from './room.service.js';
import { RoomDto} from './dto/responses/rooms.dto.js';
import { RoomSaveDto } from './dto/requests/room.save-dto.js';
import { RoomUpdateDto } from './dto/requests/room.update-dto.js';
import {RoomSearchDto} from './dto/requests/room.search-dto.js';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TYPE } from './enums/type.enum.js';
import { Roles } from '../auth/auth.decorators.js';
import { ROLES } from '../user/enums/user-roles.enum.js';
// import {Public,Roles} from '../auth/auth.decorators.js';

@ApiBearerAuth()
@Controller('rooms')
export class RoomsController {
    constructor(
    private readonly roomsService: RoomsService,
) {}

//  читаем данные новой комнаты из JSON-тела.
@Roles(ROLES.ADMIN,ROLES.AGENT)
@Post()
createRoom(@Body() roomNew: RoomSaveDto): Promise<RoomDto> {
    return this.roomsService.createRoom(roomNew);
}

// клиентский поиск свободных номеров 
// ищет свободные номера по типу, цене или количеству комнат.
//  Контроллер сам задаёт фильтр isBooked: 'false'.
@Roles(ROLES.ADMIN,ROLES.AGENT,ROLES.CLIENT)
@Get('search')
// @Roles(ROLE.USER, ROLE.MANAGER, ROLE.ADMIN)
// @ApiQuery() описывает параметр для Swagger. Например, name: 'type' задаёт имя параметра после ?,
//  required: false позволяет оставить поле пустым, а enum: TYPE перечисляет 
// доступные варианты. Само значение из URL контроллер получает через @Query().
@ApiQuery({ name: 'number', required: false, type: String })
@ApiQuery({ name: 'numberOfRooms', required: false, type: String })
@ApiQuery({ name: 'type', required: false, enum: TYPE })
@ApiQuery({ name: 'pricePerNight', required: false, type: Number })
getAvailableRooms(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
// Копируем фильтры из URL и принудительно задаём статус свободной комнаты.
    return this.roomsService.getRoomsSearch({
        ...query,
        isBooked: false,
    });
}

 // поиск для сотрудников отеля
@Roles(ROLES.ADMIN,ROLES.AGENT)
@Get('management/search')
// @Roles( ROLE.MANAGER, ROLE.ADMIN)
@ApiQuery({ name: 'number', required: false, type: String })
@ApiQuery({ name: 'numberOfRooms', required: false, type: String })
@ApiQuery({ name: 'type', required: false, enum: TYPE })
@ApiQuery({ name: 'pricePerNight', required: false, type: Number })
@ApiQuery({ name: 'isBooked', required: false, type: Boolean})
getRoomsForManagement(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
    return this.roomsService.getRoomsSearch(query);
}

// получаем номер из параметров URL для получения комнаты
@Roles(ROLES.AGENT, ROLES.ADMIN)
@Get('byNumber')

getRoomByNumber(
    @Query('roomNumber') roomNumber: string,
): Promise<RoomDto> {
    return this.roomsService.getRoomByNumber(roomNumber);
}
//получение Id, перевод в число для получения сущности room по известному id
@Roles(ROLES.AGENT, ROLES.ADMIN)
@Get(':id')
getRoomById(@Param('id', ParseIntPipe) id: number): Promise<RoomDto> {
    return this.roomsService.getRoomEntityId(id);
}
 // берём id для update room, например цену за ночь.
@Roles(ROLES.AGENT, ROLES.ADMIN)
@Patch(':id')
updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() roomUpdate: RoomUpdateDto,
): Promise<RoomDto> {
    return this.roomsService.updateRoom(id, roomUpdate);
} 
// удаление room по id . Сервис разрешает удаление, если номер свободен.
@Roles(ROLES.ADMIN)
@Delete(':id')
deleteRoomById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.roomsService.deleteRoomById(id);
}
}

