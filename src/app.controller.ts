import { Controller, Get } from '@nestjs/common';
import { StudentsService } from './students/students.service.js';

@Controller('students')
export class AppController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getStudents() {
    return {
      data: this.studentsService.getAllStudents(),
    };
  }
}
