function generateLeaderboard(students) {
    if (!Array.isArray(students) || students.length === 0) {
        return "Invalid";
    }

    if (!students.every(student => typeof student === "object" && student !== null && "name" in student && "score" in student)) {
        return "Invalid";
    }
    if (!students.every(student => typeof student.score === "number")) {
        return "Invalid";
    }

    const qualified = students.filter(student => student.score >= 70);


    const names = qualified.map(({ name }) => {
        return name.toUpperCase();
    });

    return names.slice(0, 3);
}
let students = [
    { name: "Rafi", score: 90 },
    { name: "Sadia", score: 65 },
    { name: "Karim", score: 85 },
    { name: "Nafis", score: 75 }
]
console.log(generateLeaderboard(students));
