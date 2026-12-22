import type {Request} from 'express';
import { Room } from '../room/room.entity.js';
export interface AuthenticatedRequest extends Request {
    user: {
        id: number;
        name: string;
        email: string;
        phone: string;
        room: Room;
        role: string;
    };
}