import {
    Body,
    Controller,
    Delete,
    HttpCode,
    Param,
    ParseIntPipe,
    Post,
} from '@nestjs/common';
import { BookingsService } from './booking.service.js';
import { BookingSaveDto } from './dto/requests/booking.save-dto.js';

@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) {}

    @Post()
    bookRoom(@Body() dto: BookingSaveDto): Promise<void> {
        return this.bookingsService.bookRoom(dto);
    }

    @Delete(':userId')
    @HttpCode(204)
    cancelBooking(
        @Param('userId', ParseIntPipe) userId: number,
    ): Promise<void> {
        return this.bookingsService.cancelBooking(userId);
    }
}