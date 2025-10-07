import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activiters } from './entity/Activiters.entity';
import { ActivitersService } from 'src/services/Activiters.service';
import { ActivitersController } from './controllers/activiters/activiters.controller';
import { ActivitersAddController } from './controllers/activiters/activitersAdd.controller';
import { ProfessionController } from './controllers/activiters/Profession.controller';
import { ProfessionsService } from './services/Profession.service';
import { Profession } from './entity/Profession.entity';
import { ProfessionAddController } from './controllers/activiters/ProfessionAdd.controller';
import { EmployerController } from './controllers/activiters/Employer.controller';
import { EmployersService } from './services/Employer.service';
import { EmployersAddController } from './controllers/activiters/EmployerAdd.controller';
import { Employer } from './entity/Employer.entity';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './services/Auth.service';
import { AuthController } from './controllers/activiters/Auth.controller';



@Module({
  imports: [
    ConfigModule.forRoot({envFilePath: '.env'}),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'data-base',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'ma_db',
      synchronize: true,
      entities: [
        Activiters,
        Profession,
        Employer
      ],
      logging: true
    }),
    TypeOrmModule.forFeature([
      Activiters,
      Profession,
      Employer
    ]),
    JwtModule.register({
      secret: 'tonSecretJWT',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [
    AppController,
    ActivitersController,
    ActivitersAddController,
    ProfessionController,
    ProfessionAddController,
    EmployerController,
    EmployersAddController,
    AuthController
  ],
  providers: [
    AppService,
    ActivitersService,
    EmployersService,
    ProfessionsService,
    AuthService   
  ],
})
export class AppModule {}
