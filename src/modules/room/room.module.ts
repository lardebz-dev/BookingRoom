import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Room } from './room.entity.js';
import { RoomsRepository } from './room.repository.js';
import { RoomsService } from './room.service.js';
import { RoomsMapper } from './dto/dto.mapper.js';
import { RoomsController } from './room.controller.js';
import { UsersModule } from '../user/user.module.js';

@Module({
    imports: [TypeOrmModule.forFeature([Room])],
    //	Подключает репозиторий TypeORM для сущности Room
    providers: [RoomsRepository, RoomsService, RoomsMapper],
    //Регистрирует классы, 
    //экземпляры которых NestJS создаёт и передаёт туда, где они нужны
    controllers: [RoomsController],
    //Подключает контроллер, который принимает HTTP-запросы к комнатам
    exports: [RoomsService],
    //Делает RoomsService доступным другим модулям, которые импортируют RoomsModule
})
export class RoomsModule {}
