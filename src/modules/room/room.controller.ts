import { Controller, Get, 
        Param, ParseIntPipe,ParseEnumPipe,
        Query,Post,Body,
        Patch,Delete} from '@nestjs/common';
import {RoomsService} from './room.service.js';
import { RoomDto} from './dto/responses/rooms.dto.js';
import { RoomSaveDto } from './dto/requests/room.save-dto.js';
import { RoomUpdateDto } from './dto/requests/room.update-dto.js';
import {RoomSearchDto} from './dto/requests/room.search-dto.js'
// import {Room} from './room.entity.js';
// import {TYPE} from './enums/type.enum.js'



@Controller('rooms')
export class RoomsController {
    constructor(
    private readonly roomsService: RoomsService,
) {}
@Post()
createRoom(@Body() roomNew: RoomSaveDto): Promise<RoomDto> {
    return this.roomsService.createRoom(roomNew);
}
// @Get(':id')
// getRoomById(@Param('id', ParseIntPipe) id: number): Promise<Room> {
//     return this.roomsService.getRoomEntityId(id);
// }

@Get('search')
getRoomsSearch(@Query() query: RoomSearchDto): Promise<RoomDto[]> {
    return this.roomsService.getRoomsSearch(query);
}


@Get('byNumber')
getRoomByNumber(
    @Query('roomNumber') roomNumber: string,
): Promise<RoomDto> {
    return this.roomsService.getRoomByNumber(roomNumber);
}

@Get(':id')
getRoomById(@Param('id', ParseIntPipe) id: number): Promise<RoomDto> {
    return this.roomsService.getRoomEntityId(id);
}

@Patch(':id')
updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() roomUpdate: RoomUpdateDto,
): Promise<RoomDto> {
    return this.roomsService.updateRoom(id, roomUpdate);
}

@Delete(':id')
deleteRoomById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.roomsService.deleteRoomById(id);
}
// @Get('free')
// getAllFree():Promise<RoomDto[]>{
// return this.roomsService.getAllFree();
// }


// @Get('booked')
// getAllBooked():Promise<RoomDto[]>{
// return this.roomsService.getAllBooked();
}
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

