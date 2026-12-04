// 1)
let student = {
    name: "Goga",
    address: {
        city: "Tbilisi",
        details: {
            street: "Rustaveli"
        }
    },
    grades: [90, 85],
    courses: [
        {
            name: "JavaScript",
            teacher: {
                name: "Nika"
            },
            topics: ["Objects", "Arrays"]
        }
    ]
};
// კონსოლში გამოიტანე Tbilisi , Rustaveli , 85 , JavaScripy , Nika , Arrays , Goga

console.log(student.address.city,student.address.details.street,student.grades[1],student.courses[0].name,
    student.courses[0].teacher.name,student.courses[0].topics[1],student.name)


