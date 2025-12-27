// Part A: Variables declaration and type checking
console.log("-----Part A: Variables declaration and type checking-----")
const companyName ="Karibu Groceries LTD"
const minimumTonnage = 1000
let isOperational = true
let managerName;
const closedBranches = null;

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);

/* I used 'const' for companyName, minimumTonnage, and closedBranches 
   because these values are intended to remain constant throughout the program execution.
*/

// I used 'let' for isOperational and managerName because:
//  isOperational might change if the business closes/opens.
//  managerName starts unassigned and will be given a value later.


// Part:B String Manipulation and Validation 
console.log("-----Part:B String Manipulation and Validation -----")
// Input variable declaration
let dealerNameInput = " james BOND ";

// Cleaning and formating the "dealerNameInput" variable
let cleanDealerName = dealerNameInput.trim().toLowerCase().split(' ')                              
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');                                  

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// Validation check of the name
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
    console.log("Dealer name is valid.");
} else {
    console.log("Invalid dealer name");
}



// Part C: Conditional Logic and Business Rules
console.log("-----Part C: Conditional Logic and Business Rules-----")
// Declaration of variables
let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

// KGL Business Rules Implementation
if (userRole === 'Manager') {
    console.log("Error: Sales Agents are not authorized to record procurement entries.");
} else {
    
    // Checking Tonnage if it greater or equall to 1000
    if (procurementTonnage >= 1000) {
        console.log("Tonnage requirement met.");
    } else {
        console.log("Error: Tonnage must be at least 1000kg.");
    }

    // Cost Checking and convert it to number first.
    let numCost = Number(costInUgx);
    if (numCost >= 10000) {
        console.log("Cost requirement met.");
    } else {
        console.log("Error: Cost must be at least 5 digits (10000).");
    }
}
// Logical AND (&&) Expression
let numCost = Number(costInUgx);

if (procurementTonnage >= 1000 && numCost >= 10000) {
    console.log("Procurement record valid");
} else {
    console.log("Procurement record invalid");
}

// Part D: Arrays and Produce Management 
console.log("-----Part D: Arrays and Produce Management -----")

// Initial array
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];
kglProduce.push("Green Peas");  
kglProduce.shift();                
let hasGnuts = kglProduce.includes("G-nuts"); 

console.log("Final Array:", kglProduce);
console.log(`Array Length: ${kglProduce.length}`);
console.log(`Does G-nuts exist? ${hasGnuts}`);

// Second Array 
let branch2Produce = ['Maize', 'Beans'];
// Merging arrays (concatination)
let allProduce = kglProduce.concat(branch2Produce);

console.log(allProduce);