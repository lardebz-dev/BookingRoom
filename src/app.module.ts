import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import {RoomsModule} from './modules/room/room.module.js';
import {UsersModule} from './modules/user/user.module.js'
@Module({
  imports: [
  ConfigModule.forRoot(), RoomsModule, UsersModule,
  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
      type: 'postgres',
      host: config.getOrThrow<string>('DB_HOST'),
      port: Number(config.getOrThrow<string>('DB_PORT')),
      username: config.getOrThrow<string>('DB_USER'),
      password: config.getOrThrow<string>('DB_PASSWORD'),
      database: config.getOrThrow<string>('DB_NAME'),
      autoLoadEntities: true,
      synchronize: false,
    }),
  }),
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
