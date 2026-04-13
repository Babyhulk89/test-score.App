"use strict";

// Event handler: runs when button is clicked
document.getElementById("btnEnterScores").addEventListener("click", getScores);

// Main function
function getScores() {
    // Prompt user for input
    let input = prompt("Enter test scores separated by commas:");

    // Check if user canceled or entered nothing
    if (input === null || input.trim() === "") {
        document.getElementById("output").textContent = "No scores were entered.";
        return; // stop execution
    }


    // Convert string → array
    let scoresArray = input.split(",");

    // Convert each value to a number
    let scores = scoresArray.map(score => Number(score));

    // Calculate results
    let low = Math.min(...scores);   // spread operator
    let high = Math.max(...scores);

    let total = calculateTotal(scores);
    let average = total / scores.length;

    // Round to 1 decimal
    average = average.toFixed(1);

    // Display results
    displayResults(scores, low, high, average);
}

// Function to calculate total
function calculateTotal(scores) {
    let sum = 0;

    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }

    return sum;
}

// Function to display results
function displayResults(scores, low, high, average) {
    let output = `
        Scores: ${scores.join(", ")} <br>
        Low Score: ${low} <br>
        High Score: ${high} <br>
        Average Score: ${average}
    `;

    document.getElementById("output").innerHTML = output;
}