// 1. Create a student object with name, age, department and mark.
student={
    name :"Alice",
    age:18,
    department:"CSE",
    mark:90
}
//  2. Print all object properties using dot notation.
console.log(student.name, student.age, student.department, student.mark);
//  3. Access properties using bracket notation.
console.log(student["name"], student["age"], student["department"], student["mark"]);
//  4. Add a new property called city.
student.city="Nagercoil";
console.log(student);
//  5. Update the student's mark.
student.mark=70;
console.log(student);
//  6. Delete the age property.
delete student.age;
console.log(student);
//  7. Create an employee object with a nested address object.
employee={
    name : "Alice",
    role:"Developer",
    address:{
        place:"Chunkankadai",
        city:"Nagercoil",
        pincode:629107
    }
}
console.log(employee.address.place);




