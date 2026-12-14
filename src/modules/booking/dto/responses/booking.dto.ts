import { IsPositive,IsInt} from "class-validator";
export class BookingDto {
    
    @IsInt()
    @IsPositive()
    userId: number;
   
    @IsInt()
    @IsPositive()
    roomId: number;
}