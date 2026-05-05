import { PrismaModule } from './../prisma/prisma.module';
import { Module , NestModule , MiddlewareConsumer} from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { LoggerMiddleware } from './middleware/logger.middleware';

@Module({
  imports: [PrismaModule,UsersModule],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer){
    consumer.apply(LoggerMiddleware).forRoutes('users')
  }
}
