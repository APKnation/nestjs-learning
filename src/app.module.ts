import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { StudentsService } from './students/students.service.js';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [StudentsService],
})
export class AppModule {}
