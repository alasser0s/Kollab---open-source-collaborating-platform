import { Module } from "@nestjs/common";
import { ConfigModule  , ConfigService} from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  //loading env variabls globally
  imports:[
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({ 
    imports:[ConfigModule], 
    inject:[ConfigService],
    useFactory:(configService:ConfigService) => ({
      type:'postgres', 
      host:configService.get<string>('DB_HOST'),
      port:configService.get<number>('DB_PORT'),
      username: configService.get<string>('DB_USERNAME'),
      database: configService.get<string>('DB_NAME'),
      password: configService.get<string>('DB_PASSWORD'),
 
      autoLoadEntities: true,
      synchronize: true,
    }),
    }),
  ],
  controllers: [],
  providers: [],
  })
export class AppModule {}
  