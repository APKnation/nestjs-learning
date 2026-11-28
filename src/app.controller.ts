import { Controller, Get } from '@nestjs/common';

@Controller('students')
export class AppController {
  @Get()
  getStudents() {
    return {
      message: 'Students retrieved successfully',
      students: [
        {
          id: 1,
          name: 'Atanasi',
          course: 'Software Engineering',
        },
        {
          id: 2,
          name: 'Patrick',
          course: 'Computer Science',
        },
      ],
    };
  }
}
