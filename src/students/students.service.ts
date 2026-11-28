import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  private students = [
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
    {
      id: 3,
      name: 'Kafuka',
      course: 'Computer Science',
    },
  ];

  getAllStudents() {
    return this.students;
  }
}
