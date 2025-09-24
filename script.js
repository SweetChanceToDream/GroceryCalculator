const outputElement = document.getElementById("output");

const calculateItemPrice = (price, quantity = 1) => {
    return price * quantity;
};

const cart = [
    { price: 34, quantity: 2 },
    { price: 10, quantity: 1 },
    { price: 5, quantity: 3 }
];

const calculateCartTotal = (cart) => {
    return cart.reduce((acc, item) => acc + calculateItemPrice(item.price, item.quantity), 0);
};

const applyDiscount = (total, discount = 0) => total - discount;

const generateReceipt = (cart, discount = 0) => {
    let receiptHTML = "<strong>Items:</strong><br>";

    cart.forEach(item => {
        receiptHTML += `- $${item.price} x ${item.quantity} = $${calculateItemPrice(item.price, item.quantity)}<br>`;
    });

    const subtotal = calculateCartTotal(cart);
    const finalTotal = applyDiscount(subtotal, discount);

    receiptHTML += `<br><strong>Subtotal:</strong> $${subtotal}<br>`;
    receiptHTML += `<strong>Discount:</strong> $${discount}<br>`;
    receiptHTML += `<strong>Total:</strong> $${finalTotal}`;

    // Display receipt in the HTML page
    outputElement.innerHTML = receiptHTML;
};

// Run Receipt Generator with a $5 discount
generateReceipt(cart, 5);
