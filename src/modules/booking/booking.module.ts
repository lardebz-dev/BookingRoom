import { Module } from '@nestjs/common';
import { RoomsModule } from '../room/room.module.js';
import { UsersModule } from '../user/user.module.js';
import { BookingsService } from '../booking/booking.service.js';

@Module({
    imports: [RoomsModule, UsersModule],
    providers: [BookingsService],
})
export class BookingModule {}


