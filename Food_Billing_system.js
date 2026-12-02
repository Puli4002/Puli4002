// Food Ordering System
const date= new Date()
const readline = require("readline");
const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let menu = [
    { name: "Pizza", price: 280 },
    { name: "Burger", price: 150 },
    { name: "Biryani", price: 250 },
    { name: "Coke", price: 50 }
];

let orders = [];
let subtotal = 0;
let discount = 0;
let finalAmount = 0;

function displayMenu() {   // Display Menu
    console.log("\n===== FOOD MENU =====");
    for (let i = 0; i < menu.length; i++) {
        console.log(
            (i + 1) + ". " +
            menu[i].name + " - ₹" +
            menu[i].price
        );
    }
    console.log("5. View Orders");
    console.log("6. Exit");
}
function takeOrder() {     // Take Order
    displayMenu();
    input.question("Enter your choice: ", function(choice) {
        choice = Number(choice);
        if (choice === 5) {  // View Orders
            if (orders.length === 0) {
                console.log("\nNo orders to display.");
            } else {
                console.log("\n========== YOUR ORDERS ==========");
                for (let i = 0; i < orders.length; i++) {
                    console.log(
                        orders[i].name +
                        " x " +
                        orders[i].quantity +
                        "     ₹" +
                        orders[i].total
                    );
                }
                console.log("=================================");
            }
            takeOrder();
            return;
        }
        if (choice === 6) {   //Exit
            calculateSubtotal();
            calculateDiscount();
            calculateFinalAmount();
            displayBill();
            input.close();
            return;
        }
        if (   // Validate food selection
            !Number.isInteger(choice) ||
            choice < 1 ||
            choice > menu.length
        ) {
            console.log("Invalid choice. Please try again.");
            takeOrder();
            return;
        }
        let selectedFood = menu[choice - 1];
        input.question("Enter quantity: ", function(quantity) {
            quantity = Number(quantity);
            if (!Number.isInteger(quantity) || quantity <= 0) {    // Validate quantity
                console.log(
                    "Invalid quantity. Please enter a positive whole number."
                );
                takeOrder();
                return;
            }
            let totalPrice = selectedFood.price * quantity;
            let order = {
                name: selectedFood.name,
                price: selectedFood.price,
                quantity: quantity,
                total: totalPrice
            };
            orders.push(order);
            console.log(
                selectedFood.name +
                " x " +
                quantity +
                " = ₹" +
                totalPrice
            );
            console.log("Item added successfully.");
            takeOrder();
        });
    });
}
function calculateSubtotal() {
    subtotal = 0;
    for (let i = 0; i < orders.length; i++) {
        subtotal += orders[i].total;
    }
}
function calculateDiscount() {
    if (subtotal >= 500) {
        discount = subtotal * 10 / 100;
    } else {
        discount = 0;
    }
}
function calculateFinalAmount() {
    finalAmount = subtotal - discount;
}
function displayBill() {
    console.log("\n=========== RECEIPT ===========");
    console.log("Date:-",date.toLocaleDateString("en-IN"));
    console.log("Time:-",date.toLocaleTimeString("en-IN"));
    console.log("-------- ORDERED ITEMS --------");
    if (orders.length === 0) {
        console.log("No items were ordered.");
    } else {
        for (let i = 0; i < orders.length; i++) {
            console.log(
                orders[i].name +
                " x " +
                orders[i].quantity +
                "     ₹" +
                orders[i].total
            );
        }
    }
    console.log("-------------------------------");
    console.log("Subtotal     : ₹" + subtotal);
    console.log("Discount     : ₹" + discount);
    console.log("Final Amount : ₹" + finalAmount);
    console.log("===============================");
    console.log("Thank you for ordering!");
}
takeOrder();   // Start Application
