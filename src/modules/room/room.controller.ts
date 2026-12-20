import { Controller, Get, 
        Param, ParseIntPipe,ParseEnumPipe,
        Query,Post,Body,
        Patch,Delete} from '@nestjs/common';
import {RoomsService} from './room.service.js';
import { RoomDto} from './dto/responses/rooms.dto.js';
import { RoomSaveDto } from './dto/requests/room.save-dto.js';
import { RoomUpdateDto } from './dto/requests/room.update-dto.js';
import {RoomSearchDto} from './dto/requests/room.search-dto.js';
import { ApiQuery } from '@nestjs/swagger';
import { TYPE } from './enums/type.enum.js';


@Controller('rooms')
export class RoomsController {
    constructor(
    private readonly roomsService: RoomsService,
) {}
//  читаем данные новой комнаты из JSON-тела.
@Post()
createRoom(@Body() roomNew: RoomSaveDto): Promise<RoomDto> {
    return this.roomsService.createRoom(roomNew);
}

// клиентский поиск свободных номеров 
// ищет свободные номера по типу, цене или количеству комнат.
//  Контроллер сам задаёт фильтр isBooked: 'false'.
@Get('search')
// @ApiQuery() описывает параметр для Swagger. Например, name: 'type' задаёт имя параметра после ?,
//  required: false позволяет оставить поле пустым, а enum: TYPE перечисляет 
// доступные варианты. Само значение из URL контроллер получает через @Query().
@ApiQuery({ name: 'number', required: false, type: String })
@ApiQuery({ name: 'numberOfRooms', required: false, type: String })
@ApiQuery({ name: 'type', required: false, enum: TYPE })
@ApiQuery({ name: 'pricePerNight', required: false, type: String })
getAvailableRooms(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
// Копируем фильтры из URL и принудительно задаём статус свободной комнаты.
    return this.roomsService.getRoomsSearch({
        ...query,
        isBooked: 'false',
    });
}

 // поиск для сотрудников отеля
@Get('management/search')
@ApiQuery({ name: 'number', required: false, type: String })
@ApiQuery({ name: 'numberOfRooms', required: false, type: String })
@ApiQuery({ name: 'type', required: false, enum: TYPE })
@ApiQuery({ name: 'pricePerNight', required: false, type: String })
@ApiQuery({ name: 'isBooked', required: false, enum: ['true', 'false'] })
getRoomsForManagement(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
    return this.roomsService.getRoomsSearch(query);
}

// получаем номер из параметров URL для получения комнаты
@Get('byNumber')
getRoomByNumber(
    @Query('roomNumber') roomNumber: string,
): Promise<RoomDto> {
    return this.roomsService.getRoomByNumber(roomNumber);
}
//получение Id, перевод в число для получения сущности room по известному id
@Get(':id')
getRoomById(@Param('id', ParseIntPipe) id: number): Promise<RoomDto> {
    return this.roomsService.getRoomEntityId(id);
}
 // берём id для update room, например цену за ночь.
@Patch(':id')
updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() roomUpdate: RoomUpdateDto,
): Promise<RoomDto> {
    return this.roomsService.updateRoom(id, roomUpdate);
} 
// удаление room по id . Сервис разрешает удаление, если номер свободен.
@Delete(':id')
deleteRoomById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.roomsService.deleteRoomById(id);
}
}


// @Post('search')
// @HttpCode(200)
// getAvailableRooms(@Body() filters: RoomSearchDto): Promise<RoomDto[]> {
//     return this.roomsService.getRoomsSearch({
//         number: filters.number,
//         type: filters.type,
//         numberOfRooms: filters.numberOfRooms?.toString(),
//         pricePerNight: filters.pricePerNight?.toString(),
//         isBooked: 'false',
//     });
// }

// @Get('management/rooms/search')
// getRoomsSearch(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
//     return this.roomsService.getRoomsSearch(query);
// }

// @Get('free')
// getAllFree():Promise<RoomDto[]>{
// return this.roomsService.getAllFree();
// }


// @Get('booked')
// getAllBooked():Promise<RoomDto[]>{
// return this.roomsService.getAllBooked();

// @Get('free/byTypeandNumber')
// getFreeByTypeAndNumberOfRooms(
//     @Query('type', new ParseEnumPipe(TYPE)) type: TYPE,
//     @Query('numberOfRooms', ParseIntPipe) numberOfRooms: number,
// ): Promise<RoomDto[]> {
//     return this.roomsService.getFreeByTypeAndNumberOfRooms(type, numberOfRooms);
// }

// @Get('free/by-count')
// getFreeByNumberOfRooms(
//     @Query('numberOfRooms', ParseIntPipe) numberOfRooms: number,
// ): Promise<RoomDto[]> {
//     return this.roomsService.getFreeByNumberOfRooms(numberOfRooms);
// }

// @Get(':id')
// getRoomById(@Param('id', ParseIntPipe) id: number): Promise<Room> {
//     return this.roomsService.getRoomEntityId(id);
// }