//task 1
console.log("----------------------Task 1------------------------------------------");

function addParamsToRequest(obj) {
  let count = 0;

  return function (data) {
    count += 1;

    return {
      ...data,
      ...obj,
      count
    };
  };
}

SomeObject = {accesstoken: 'qwerty'};

const sendData = addParamsToRequest(SomeObject);
const result = sendData({name : 'John', email: 'IDK@Gmail.com'});
const result2 = sendData({age : 30, country: 'USA'});
console.log(result);
console.log(result2);

//task 2
console.log("----------------------Task 2------------------------------------------");

const obj = {

    getData: function () {

        console.log(`Person name is: ${ this.name } and his age ${ this.age }`);

    }

}

obj.getData.call({ name: "John", age: 25 });

function call(name, age) {
    obj.getData.call({ name: name, age: age });    
}

call("Alice", 30);
call("Bob", 22);

//Task 3 
console.log("----------------------Task 3------------------------------------------");

const root = {
    name: 'name',
    type: 'folder',
    children: [
        {
            name: 'folder 1',
            type: 'folder',
            children: [
                {
                    name: 'folder 2',
                    type: 'folder',
                    children: [
                        {
                            name: 'file 3',
                            type: 'file',
                            size: 30
                        }
                    ]
                }
            ]
        },
        {
            name: 'file 1',
            type: 'file',
            size: 10
        },
        {
            name: 'file 2',
            type: 'file',
            size: 20
        }
    ]
};


function findFiles() {
    let arr = [];

    return function countFiles(obj) {
        if (obj.type === 'file') {
            arr.push(obj);
        } else {
            obj.children.forEach(child => countFiles(child));
        }
        return arr;
    };
}

const find = findFiles();
console.log(find(root));

console.log("----------------------Task 4------------------------------------------");

console.log("ES6 Classes Example");

class Person {
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
    }

    introduce() {
        console.log(`Hi, I'm ${this.name}. My phone number is ${this.phone}.`);
    }
}

class Student extends Person {
    constructor(name, phone, course) {
        super(name, phone);
        this.course = course;
    }
    study() {
        console.log(`I am studying at ${this.course} course.`);
    }
}

class Teacher extends Person {
    constructor(name, phone, subject) {
        super(name, phone);
        this.subject = subject;
    }
    teach() {
        console.log(`I teach ${this.subject}.`);
    }
}

const student = new Student("Alice", "123-456-7890", "Computer Science");
const teacher = new Teacher("Mr. Smith", "555-555-5555", "Physics");
student.introduce();
student.study();
teacher.introduce();
teacher.teach();

console.log("ES5 classes/prototypes Example");

function PersonES5(name, phone) {
    this.name = name;
    this.phone = phone;
}
PersonES5.prototype.introduce = function () {
    console.log("Hi, I'm " + this.name + ". My phone number is " + this.phone + ".");
}

function StudentES5(name, phone, course) {
    PersonES5.call(this, name, phone);
    this.course = course;
}
StudentES5.prototype = Object.create(PersonES5.prototype);
StudentES5.prototype.constructor = StudentES5;
StudentES5.prototype.study = function () {
    console.log("I am studying at " + this.course + " course.");
}

function TeacherES5(name, phone, subject) {
    PersonES5.call(this, name, phone);
    this.subject = subject;
}
TeacherES5.prototype = Object.create(PersonES5.prototype);
TeacherES5.prototype.constructor = TeacherES5;
TeacherES5.prototype.teach = function () {
    console.log("I teach " + this.subject + ".");
}

const studentES5 = new StudentES5("Bob", "098-765-4321", "Mathematics");
const teacherES5 = new TeacherES5("Ms. Johnson", "444-444-4444", "Chemistry");
studentES5.introduce();
studentES5.study();
teacherES5.introduce();
teacherES5.teach();