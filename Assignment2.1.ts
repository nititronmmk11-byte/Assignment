let students: [string, number][] = [
    ["Alice", 85],
    ["Bob", 72],
    ["Charlie", 95],
    ["David", 45]
];
for (let student of students) {
    let name = student[0];
    let score = student[1];
    let grade = "";

    if (score >= 80) {
        grade = "A";
    } else if (score >= 70) {
        grade = "B";
    } else if (score >= 60) {
        grade = "C";
    } else if (score >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    console.log(`${name} received ${score} and grade ${grade}`);
}