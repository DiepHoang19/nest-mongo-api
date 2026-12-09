import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './module/user/user.module';
import { ProductModule } from './module/products/products.module';
import { GoogleAuthModule } from './module/auth/google-auth.module';
import { UploadController } from './module/upload/upload.controller';
import { CategoriesModule } from './module/categories/categories.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>('MONGODB_URI'), // Lấy URI từ biến môi trường
        // Index configuration
        autoIndex: configService.get('NODE_ENV') !== 'production',

        // Connection pool configuration
        maxPoolSize: 20, // Số lượng kết nối tối đa trong pool
        minPoolSize: 2, // Số lượng kết nối tối thiểu trong pool

        // Connection timeout and socket options
        connectTimeoutMS: 10000, // Timeout khi thiết lập kết nối
        serverSelectionTimeoutMS: 5000, // Thời gian tìm MongoDB Server
        socketTimeoutMS: 45000, // Timeout khi socket không hoạt động

        // Retryable writes and write concern
        retryAttempts: 5, // Số lần thử kết nối lại khi khởi động
        retryDelay: 3000, // Thời gian chờ giữa các lần thử kết nối lại (ms)
      }),
    }),

    UserModule,
    ProductModule,
    GoogleAuthModule,
    CategoriesModule,
  ],
  controllers: [AppController, UploadController],
  providers: [AppService],
})
export class AppModule {}
