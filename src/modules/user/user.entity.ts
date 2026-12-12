// 1. Модуль User (Пользователь)
// id
// name
// email
// password
// phone
// room
// active
import {Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn} from 'typeorm';
import {Room} from '../room/room.entity.js'
@Entity('users')
class User {
    @PrimaryGeneratedColumn()
    id:number;
    @Column()
    name:string;
    @Column({unique:true})
    email:string;
    @Column()
    password:string;
    @Column({unique:true})
    phone:string;
    @OneToOne(() => Room, { nullable: true })
    @JoinColumn({ name: 'room_id' })
    room: Room | null;
    @Column()
    active:boolean;
}
export {User};