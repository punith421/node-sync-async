const fs = require("fs");

console.log("===== SYNCHRONOUS =====");

const syncStart = Date.now();

const file1 = fs.readFileSync("file1.txt", "utf8");
console.log(file1);

const file2 = fs.readFileSync("file2.txt", "utf8");
console.log(file2);

const file3 = fs.readFileSync("file3.txt", "utf8");
console.log(file3);

const syncEnd = Date.now();

console.log("Synchronous time:", syncEnd - syncStart, "ms");


console.log("\n===== ASYNCHRONOUS =====");

const asyncStart = Date.now();

let completed = 0;

function checkFinished() {
    completed++;

    if (completed === 3) {
        const asyncEnd = Date.now();
        console.log("All files finished");
        console.log("Asynchronous time:", asyncEnd - asyncStart, "ms");
    }
}

fs.readFile("file1.txt", "utf8", (err, data) => {
    if (err) throw err;

    console.log(data);
    checkFinished();
});

fs.readFile("file2.txt", "utf8", (err, data) => {
    if (err) throw err;

    console.log(data);
    checkFinished();
});

fs.readFile("file3.txt", "utf8", (err, data) => {
    if (err) throw err;

    console.log(data);
    checkFinished();
});