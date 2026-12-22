import { Room } from "../../../room/room.entity.js";

export class UserDto {
    id: number;
    name: string;
    email: string;
    phone: string;
    room: Room | null; 
}