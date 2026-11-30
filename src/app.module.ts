import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { StudentsService } from './students/students.service.js';
import { TaskModule } from './task/task.module.js';

@Module({
  imports: [TaskModule],
  controllers: [AppController],
  providers: [StudentsService],
})
export class AppModule {}
