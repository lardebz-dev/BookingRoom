import { TYPE } from '../../enums/type.enum.js';
import {
    IsEnum,
    IsIn,
    IsString,
    Length,
    Matches,
    ValidateIf,
} from 'class-validator';

export class RoomSearchDto {
    @ValidateIf((_dto, value) => value !== undefined)
    @Length(1, 10)
    @Matches(/^(?=.*[0-9])[0-9\p{L} -]+$/u, {
        message: 'Room number must contain at least one digit and may contain letters, spaces and dashes',
    })
    number?: string;
   

    @ValidateIf((_dto, value) => value !== undefined)
    @IsString()
    @Matches(/^[1-9][0-9]*$/, {
        message: 'Number of rooms must be a positive integer',
    })
    numberOfRooms?: string;



    @ValidateIf((_dto, value) => value !== undefined)
    @IsEnum(TYPE)
    type?: TYPE;

    @ValidateIf((_dto, value) => value !== undefined)
    // @IsString()
    // @Matches(/^(?:0|[1-9][0-9]{0,7})(?:\.[0-9]{1,2})?$/, {
    //     message: 'Price per night must have up to 8 integer and 2 decimal digits',
    // })
    pricePerNight?: number;

    @ValidateIf((_dto, value) => value !== undefined)
    //@IsIn([true, false])
    isBooked?: boolean;
}