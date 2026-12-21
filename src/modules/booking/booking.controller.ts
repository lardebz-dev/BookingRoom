import {
    Body,
    Controller,
    Delete,
    HttpCode,
    Param,
    ParseIntPipe,
    Post,
    Req,
} from '@nestjs/common';
import { BookingsService } from './booking.service.js';
import { BookingSaveDto } from './dto/requests/booking.save-dto.js';
import { Roles } from '../auth/auth.decorators.js';
import { ROLES } from '../user/enums/user-roles.enum.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import  type {AuthenticatedRequest} from './authenticatedRequest.js';


@ApiBearerAuth()
@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) {}
    @Roles(ROLES.ADMIN,ROLES.AGENT)
    @Post('reservation_management')
    bookRoom(@Body() dto: BookingSaveDto): Promise<void> {
        return this.bookingsService.bookRoom(dto);
    }

    //room reservation by client
    @Roles(ROLES.CLIENT)
    @Post(':roomId/reservation')
    bookRoomByUser(
        @Param('roomId',ParseIntPipe) roomId: number,
        @Req() req: AuthenticatedRequest
    ): Promise<void> {
        const userId: number = req.user.id;
        return this.bookingsService.bookRoom({userId: userId, roomId: roomId});
    }

    @Roles(ROLES.ADMIN,ROLES.AGENT,ROLES.CLIENT)
    @Delete(':userId')
    @HttpCode(204)
    cancelBooking(
        @Param('userId', ParseIntPipe) userId: number,
    ): Promise<void> {
        return this.bookingsService.cancelBooking(userId);
    }
}