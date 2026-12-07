// console.log("helllow world")
// console.log("developer")

check_date= new Date()
// console.log(check_date.toString())
// console.log(typeof check_date)

let create_date= new Date(2022,0,2)
// console.log(check_date.toDateString())

 const create_array=[1,2,4,3,21]

// console.log(create_array[2])

create_array.push(6)

// console.log(create_array)


create_array.unshift(788)
// console.log(create_array)


create_array.shift()

let create_object={


    name : "kaif",
    email:"kaif@gmail.com",
    age:22,

}

// console.log("name",create_object.name)
// console.log("email",create_object.email)
// console.log("age",create_object.age)


Object.freeze(create_object)

create_object.email = "kamran@gmail.com"
create_object.name="hassan "
create_object.age =67
// console.log(create_object)


const course={


    course_name:"database",
    course_teacher:"sir ayaz",
    course_prize:"9000"
}


const  {course_name}=course
const {course_teacher}=course
const {course_prize}= course

console.log("course:",course_name)
console.log("teacher:",course_teacher)
console.log("prize:",course_prize)