// Array of student objects
let students = [
    {
        name: "Vandya",
        marks: [85, 90, 78]
    },
    {
        name: "Rahul",
        marks: [70, 88, 92]
    },
    {
        name: "Anjali",
        marks: [95, 80, 85]
    }
];

// Function to calculate average
function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

// Display student details with average
for (let i = 0; i < students.length; i++) {
    let avg = calculateAverage(students[i].marks);

    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);
    console.log("Average:", avg);
    console.log("----------------------");
}