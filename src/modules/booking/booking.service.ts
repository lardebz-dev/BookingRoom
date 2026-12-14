import {RoomsService} from '../room/room.service.js';
import {UsersService} from '../user/user.service.js';
import {Injectable, ConflictException, NotFoundException } from "@nestjs/common";
import { BookingSaveDto } from './dto/requests/booking.save-dto.js';
import { EntityNotFoundException,
        EntityAlreadyExistsException,
        EntityDeleteException} from '../../exceptions/index.js';



@Injectable()
export class BookingsService{
    constructor (private readonly roomsService:RoomsService,
                private readonly usersService:UsersService,
                ){}
    // Book a room / Бронирование комнаты
    async bookRoom(bookingSaveDto: BookingSaveDto): Promise<void> {
        const user = await this.usersService.getUserById(bookingSaveDto.userId);//<User>
        const room = await this.roomsService.getRoomEntityId(bookingSaveDto.roomId);//<Room>

    if (!user.active) {
        throw new ConflictException('User is not active');
}

    if (user.room !== null) {
    throw new ConflictException('User has already booked a room');
}

    if (room.isBooked) {
    throw new ConflictException('Room is already booked');
}
        user.room = room;
        room.isBooked = true;
        
    
    // Assign room / Назначение комнаты
        await this.usersService.assignRoom(user.id, room);

        // Update booking status / Изменение статуса бронирования
        await this.roomsService.setBookingStatus(room.id, true);
    

    }
    
}