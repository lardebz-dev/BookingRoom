// id
// number
// numberOfRooms
// type (STANDART, PREMIUM, LUX)
// pricePerNight
// isBooked
import { TYPE } from "../../enums/type.enum.js";
export class RoomDto {
    id:number;
    number: string;
    numberOfRooms: number;
    type: TYPE;
    pricePerNight: number;
    isBooked:boolean;
}