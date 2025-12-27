// Part A
console.log("-----Part A:  Function Implementation-----")
// Calculate Procurement Cost
function calculateProcurementCost(tonnageInKg, pricePerKg) {
    if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' || tonnageInKg < 0 || pricePerKg < 0) {
        return "Invalid input";
    }
    return tonnageInKg * pricePerKg;
}
console.log(calculateProcurementCost(1000, 5))
console.log(calculateProcurementCost(-1000, 5))

// Arrow function for Buyer Name Validation
const validateBuyerName = (buyerName) => {
    return buyerName.length >= 2 && buyerName.trim() !== "";
};
console.log(validateBuyerName("Kulong"))
// Authorization Check using Switch
function checkUserAuthorization(role) {
    switch (role) {
        case 'Manager':
            return "procurement and sales";
        case 'Sales Agent':
            return "sales only";
        case 'Director':
            return "view aggregations";
        default:
            return "unauthorized";
    }
}
console.log(checkUserAuthorization("Director"))

// Part B
console.log("-----Part B: Object Creation and Manipulation-----")
// Function to create sales record
function createSalesRecord(tonnage, buyerName, produceName, amountPaid) {
    return {
        id: Math.floor(1000 + Math.random() * 9000), 
        produceName: produceName,
        tonnageInKgs: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCreditSale: false
    };
}

// Manipulation of Object
let mySale = createSalesRecord(1500, "Kulong Lam", "Beans", 8250000);
mySale.branch = "Makerere Kikoni";
mySale.isCreditSale = true;

// Adding property using bracket notation
mySale["dueDate"] = "2026-01-19";

// Log all keys
console.log("Property names:", Object.keys(mySale));

// for...in loop to iterate over object
for (let key in mySale) {
    console.log(`Property: ${key}, Value: ${mySale[key]}`);
}


// Part C
console.log("-----Part C: Loop Implementation and Data Processing -----")
// Weekly Tonnage Analysis
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
let totalTonnage = 0;

for (let i = 0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i];
}

let averageTonnage = totalTonnage / weeklyTonnage.length;
console.log(`Total weekly tonnage: ${totalTonnage} kg`);
console.log(`Average daily tonnage: ${averageTonnage.toFixed(2)} kg`);

// Credit Sales Count using for of loop and continue
let salesRecords = [
    createSalesRecord(500, "Kulong", "Maize", 2400000),
    createSalesRecord(200, "Lam", "Beans", 1100000),
    createSalesRecord(800, "Wuol", "G-nuts", 5760000),
    createSalesRecord(1000, "Nyar", "Soybeans", 5800000),
    createSalesRecord(300, "Joseph", "Cow peas", 1800000)
];

// Manually setting some to credit for testing
salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;
for (let record of salesRecords) {
    if (record.isCreditSale !== true) {
        continue;
    }
    creditCount++;
}
console.log(`Total credit sales: ${creditCount}`);

// Stock Check using break
let inventory = [
    {name: 'Beans', tonnage: 500},
    {name: 'Maize', tonnage: 0},
    {name: 'G-nuts', tonnage: 300}
];

for (let k = 0; k < inventory.length; k++) {
    if (inventory[k].tonnage === 0) {
        console.log(`Manager Alert: ${inventory[k].name} is out of stock`);
        break; 
    }
}