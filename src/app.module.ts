import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BookingModule } from './modules/booking/booking.module.js';
import { RoomsModule } from './modules/room/room.module.js';
import { UsersModule } from './modules/user/user.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { APP_GUARD} from '@nestjs/core';
import AuthGuard from './modules/auth/auth.guard.js';
import RolesGuard from './modules/auth/roles.guard.js';

@Module({
    imports: [
        ConfigModule.forRoot({isGlobal: true}),
        RoomsModule,
        UsersModule,
        BookingModule,
        AuthModule,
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
                synchronize: true,
            }),
        }),
    ],
    controllers: [AppController],
    providers: [AppService,
        {provide: APP_GUARD, useClass: AuthGuard},
        {provide: APP_GUARD, useClass: RolesGuard}
    ],
})
export class AppModule {}
