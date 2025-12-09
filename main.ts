// Ask user for start and end numbers
const startNumber = parseInt(prompt("Please enter a number larger than 32, and less than 126: ") || "0");
const endNumber = parseInt(prompt("Please enter a number larger than " + startNumber + " and less than 126: ") || "0");

// Loop from startNumber to endNumber and print ASCII characters
for (let i = startNumber; i <= endNumber; i++) {
  console.log(i + " = " + String.fromCharCode(i));
}