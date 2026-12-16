// 2. Модуль Room (Комната)
// id
// number
// numberOfRooms
// type (STANDART, PREMIUM, LUX)
// pricePerNight
// isBooked
import {Entity, Column, PrimaryGeneratedColumn} from 'typeorm';
import {TYPE} from './enums/type.enum.js'

@Entity('rooms')
class Room {
@PrimaryGeneratedColumn()
id:number;
@Column({unique:true})
number:string;
@Column({default:1})
numberOfRooms:number;
@Column({ type: 'enum', enum: TYPE })
type:TYPE
@Column()
pricePerNight:number;
@Column({default: false})
isBooked:boolean;
}
export {Room}

