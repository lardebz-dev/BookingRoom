import { ConflictException, Injectable } from '@nestjs/common';
import {
    EntityAlreadyExistsException,
    EntityNotFoundException,
} from '../../exceptions/index.js';
import { RoomsService } from '../room/room.service.js';
import { UsersService } from '../user/user.service.js';
import { BookingSaveDto } from './dto/requests/booking.save-dto.js';

@Injectable()
export class BookingsService {
    constructor(
        private readonly roomsService: RoomsService,
        private readonly usersService: UsersService,
    ) {}

    // Book a room / Забронировать комнату
    async bookRoom(dto: BookingSaveDto): Promise<void> {
        const user = await this.usersService.getEntityById(dto.userId);
        const room = await this.roomsService.getRoomEntityId(dto.roomId);

        if (!user.active) { 
            throw new ConflictException('User is not active');
        }

        if (user.room !== null) {
            throw new EntityAlreadyExistsException(
                'Booking',
                'user ID',
                user.id,
            );
        }

        if (room.isBooked) {
            throw new EntityAlreadyExistsException(
                'Booking',
                'room ID',
                room.id,
            );
        }

        await this.usersService.assignRoom(user.id, room);
        await this.roomsService.setBookingStatus(room.id, true);
    }

    //book a room by client:
    

    // Cancel a booking / Отменить бронирование
    async cancelBooking(userId: number): Promise<void> {
        const user = await this.usersService.getActiveEntityById(userId);
        const room = user.room;

        if (!room) {
            throw new EntityNotFoundException('Booking', 'user ID', userId);
        }

        await this.usersService.assignRoom(userId, null);
        await this.roomsService.setBookingStatus(room.id, false);
    }
}