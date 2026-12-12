import { TYPE } from "../../enums/type.enum.js";
import { IsNumber, IsPositive,Length,Matches,IsInt,ValidateIf, IsEnum} from "class-validator";
// id
// number
// numberOfRooms
// type (STANDART, PREMIUM, LUX)
// pricePerNight
// isBooked

export class RoomSaveDto {
    ///number of room//////
    @Length(1, 10)
    @Matches(/^(?=.*[0-9])[0-9\p{L} -]+$/u, {
    message: 'Room number must contain at least one digit and may contain letters, spaces and dashes',
    })
    number: string;
   
    @ValidateIf((_dto, value) => value !== undefined)
    @IsInt()
    @IsPositive()
    numberOfRooms?: number;
    @IsEnum(TYPE)
    type: TYPE;
    @IsNumber()
    @IsPositive()
    pricePerNight: number;
}
// ^	Начало строки
// (?=.*[0-9])	Обязательно хотя бы одна цифра в любом месте строки
// [0-9\p{L} -]	Разрешённые символы: цифры, буквы любого алфавита, пробел и дефис
// +	Один или несколько разрешённых символов
// $	Конец строки
// u	Режим Unicode, необходимый для \p{L}