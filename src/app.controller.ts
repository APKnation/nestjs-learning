import { Controller, Get } from '@nestjs/common';
import { StudentsService } from './students/students.service.js';

@Controller('students')
export class AppController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getStudents() {
    return {
      message: 'Students retrieved successfully',
      data: this.studentsService.getAllStudents(),
    };
  }
}
