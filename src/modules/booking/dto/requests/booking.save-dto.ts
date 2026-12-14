import { IsPositive,IsInt} from "class-validator";
export class BookingSaveDto {
    
    @IsInt()
    @IsPositive()
    userId: number;
   
    @IsInt()
    @IsPositive()
    roomId: number;
}