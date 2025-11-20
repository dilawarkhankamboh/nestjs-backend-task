// src/modules/config/config.module.ts
import { Module } from '@nestjs/common';
import {
  ConfigModule as NestConfigModule,
  ConfigService,
} from '@nestjs/config';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env', // .env file path
      load: [
        () => ({
          database: {
            host: process.env.DB_HOST || 'localhost',
            port: 5432,
            username: process.env.DB_USER || 'postgres',
            password: process.env.DB_PASS || 'secret',
            database: process.env.DB_NAME || 'Ecommerce',
          },
        }),
      ],
    }),
  ],
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
