// number, numberOfRooms, type, pricePerNight
import { TYPE } from "../../enums/type.enum.js";
import { IsNumber, IsPositive,Length,Matches,IsInt,ValidateIf, IsEnum} from "class-validator";

export class RoomUpdateDto{
    @ValidateIf((_dto, value) => value !== undefined)
    @Length(1, 10)
    @Matches(/^(?=.*[0-9])[0-9\p{L} -]+$/u, {
    message: 'Room number must contain at least one digit and may contain letters, spaces and dashes',
    })
    number?: string;

    @ValidateIf((_dto, value) => value !== undefined)
    @IsInt()
    @IsPositive()
    numberOfRooms?: number;

    @ValidateIf((_dto, value) => value !== undefined)
    @IsEnum(TYPE)
    type?: TYPE;


    @ValidateIf((_dto, value) => value !== undefined)
    @IsNumber()
    @IsPositive()
    pricePerNight?: number;

}