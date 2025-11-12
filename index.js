console.log('Мы ещё пойдём в форест? ✨')
import {Student} from './student.js';
import {GraduatedStudent} from './alco.js';
const students = [
    new Student("Евгений",3,1),
    new GraduatedStudent("Евгений",4,1,"no")
];
students.forEach(student => {student.show()})