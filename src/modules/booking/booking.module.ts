import { Module } from '@nestjs/common';
import { RoomsModule } from '../room/room.module.js';
import { UsersModule } from '../user/user.module.js';
import { BookingsService } from '../booking/booking.service.js';
import {BookingsController} from './booking.controller.js'
import { AuthModule } from '../auth/auth.module.js';

@Module({
    imports: [RoomsModule, UsersModule,AuthModule],
    providers: [BookingsService],
    controllers:[BookingsController],
})
export class BookingModule {}


