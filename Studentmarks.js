const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter your marks: ", (input) => {
    const a = Number(input);
    if (a >= 90 && a <= 100) {
        console.log("Grade: A");
    } else if (a >= 75 && a <= 89) {
        console.log("Grade: B");
    } else if (a >= 60 && a <= 74) {
        console.log("Grade: C");
    } else if (a >= 40 && a <= 59) {
        console.log("Grade: D");
    } else if (a >= 0 && a < 40) {
        console.log("Grade: Fail");
    } else {
        console.log("Invalid marks. Please enter marks between 0 and 100.");
    }
    rl.close();
});
