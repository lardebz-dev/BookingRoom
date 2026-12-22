// Модуль Room (Комната)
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
@Column({default: 0 })
pricePerNight:number;
@Column({default: false})
isBooked:boolean;
}
export {Room}
// {
//     "number":"12A",
//     "numberOfRooms":1,
//     "type":"STANDART",
//     "pricePerNight":60,
// }
// name	Берётся из имени свойства класса
// type	Выводится из типа свойства.В PostgreSQL string обычно становится varchar.
// ###########################################################
// Тип PostgreSQL	        # Тип свойства в TypeScript	
// #########################################################
// varchar, text, char	    # string	                    
// smallint, integer (int)	# number	            42
// real, double precision	# number	            4.75
// numeric, decimal	        #                     
// boolean	                # boolean	            true, false
//////// значения по умолчанию///////
// nullable-false	Колонка получает ограничение NOT NULL.
// unique -	false	Повторяющиеся значения разрешены.
// @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
