// Part A:  Higher Order Functions Data Transformation 
console.log("-----Part A: Higher Order Functions Data Transformation-----")
// Procurement record objects
const procurementRecords = [
    { 
        id: 1, 
        dealerName: "John & Sons",
        produceType: "Beans", 
        tonnageInKgs: 1200,
        costInUgx: 6600000, 
        procurementDate: new Date('2025-12-15')
     },
    { 
        id: 2, 
        dealerName: "Sarah Nyibol", 
        produceType: "Grain Maize", 
        tonnageInKgs: 800, 
        costInUgx: 3840000, 
        procurementDate: new Date('2025-12-16') 
    },
    { 
        id: 3, 
        dealerName: "Lam Produce", 
        produceType: "G-nuts", 
        tonnageInKgs: 1500, 
        costInUgx: 10800000, 
        procurementDate: new Date('2025-12-18') 
    },
    { 
        id: 4, 
        dealerName: "Aluel Traders", 
        produceType: "Cow peas", 
        tonnageInKgs: 2000, 
        costInUgx: 12000000, 
        procurementDate: new Date('2025-12-19') 
    },
    { 
        id: 5, 
        dealerName: "John & Sons", 
        produceType: "Soybeans", 
        tonnageInKgs: 500, 
        costInUgx: 2900000, 
        procurementDate: new Date('2025-12-20') 
    },
    { 
        id: 6, 
        dealerName: "Bol Logistics ltd", 
        produceType: "Beans", 
        tonnageInKgs: 2500, 
        costInUgx: 13750000, 
        procurementDate: new Date('2025-12-23') }
];

// Using .map() to add costPerKg
const unitCostRecords = procurementRecords.map(record => ({
     ...record,
    costPerKg: record.costInUgx / record.tonnageInKgs
}));

// Using .filter() for minimum tonnage requirement
const largeProcurements = unitCostRecords.filter(record => record.tonnageInKgs >= 1000);
console.log("Filtered Records (>= 1000kg):", largeProcurements);
console.log(`Number of large procurements: ${largeProcurements.length}`);

// Using .reduce() for totals
const totalTonnage = procurementRecords.reduce((sum, record) => sum + record.tonnageInKgs, 0);
const totalCost = procurementRecords.reduce((sum, record) => sum + record.costInUgx, 0);

console.log(`Total Tonnage Procured: ${totalTonnage} Kgs`);
console.log(`Total Cost of Procurement: ${totalCost} UgX`);


// Part B: Sets for Unique Data Management
console.log("-----Part B: Sets for Unique Data Management-----")
// Using a Function to get unique dealers list
function getUniqueDealers(records) {
    const dealerSet = new Set(records.map(record => record.dealerName));
    return Array.from(dealerSet); 
}

console.log("Unique Dealers List:", getUniqueDealers(procurementRecords));

// Set for authorized roles
const authorizedRoles = new Set(['Manager', 'Director']);

function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}

// Testing roles
console.log(`Is Manager authorized? ${isAuthorizedForProcurement('Manager')}`);  
console.log(`Is Sale Agent authorized? ${isAuthorizedForProcurement('Sale Agent')}`);     



// Part C: Maps for Price Management
console.log("-----Part C: Maps for Price Management------")
// Creating kglPriceList Map
const kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
    
]);

// Calculating Sale Total using function
function calculateSaleTotal(produceName, tonnageInKgs) {
    const price = kglPriceList.get(produceName);
    
    if (price === undefined) {
        return "Price not found";
    }
    
    return price * tonnageInKgs;
}

// Testing the sale calculation
console.log(`Total for 1000kg Beans: ${calculateSaleTotal('Beans', 1000)} UgX`);
console.log(`Total for 1000kg Rice: ${calculateSaleTotal('Rice', 50)}`);

// Iteration and highest price calculation
kglPriceList.forEach((price, name) => {
    console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
});

// Calculate highest price using reduce on Map values
const pricesArray = Array.from(kglPriceList.values());
const highestPrice = pricesArray.reduce((max, current) => current > max ? current : max, pricesArray[0]);

console.log(`Highest Price in Map: ${highestPrice} UgX`);