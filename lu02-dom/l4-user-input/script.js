const card = document.getElementById('order-card');

// Crust prices
const CRUST_THIN_PRICE = Number(
    document.querySelector('#crust-thin-price').textContent,
);
const CRUST_REGULAR_PRICE = Number(
    document.querySelector('#crust-regular-price').textContent,
);
const CRUST_THICK_PRICE = Number(
    document.querySelector('#crust-thick-price').textContent,
);

// Sauce prices
const SAUCE_TOMATO_PRICE = Number(
    document.querySelector('#sauce-tomato-price').textContent,
);
const SAUCE_WHITE_PRICE = Number(
    document.querySelector('#sauce-white-price').textContent,
);
const SAUCE_PESTO_PRICE = Number(
    document.querySelector('#sauce-pesto-price').textContent,
);

// Topping prices
const TOPPING_PEPPERONI_PRICE = Number(
    document.querySelector('#topping-pepperoni-price').textContent,
);
const TOPPING_MUSHROOMS_PRICE = Number(
    document.querySelector('#topping-mushrooms-price').textContent,
);
const TOPPING_OLIVES_PRICE = Number(
    document.querySelector('#topping-olives-price').textContent,
);

let totalPrice = 0;

// User input
const userCrust = prompt('Choose your crust: thin, regular, or thick?')
    .toLocaleLowerCase()
    .trim();
const userSauce = prompt('Choose your sauce: tomato, white, or pesto?')
    .toLocaleLowerCase()
    .trim();
const userTopping = prompt('Choose one topping: pepperoni, mushrooms or olives')
    .toLocaleLowerCase()
    .trim();

let crust, sauce, topping;

switch (userCrust) {
    case 'thin':
        totalPrice += CRUST_THIN_PRICE;
        crust = 'Thin';
        break;
    case 'thick':
        totalPrice += CRUST_THICK_PRICE;
        crust = 'Thick';
        break;
    default:
        crust = 'Regular';
        totalPrice += CRUST_REGULAR_PRICE;
}

switch (userSauce) {
    case 'white':
        sauce = 'White';
        totalPrice += SAUCE_WHITE_PRICE;
        break;
    case 'pesto':
        sauce = 'Pesto';
        totalPrice += SAUCE_PESTO_PRICE;
        break;
    default:
        sauce = 'Tomato';
        totalPrice += SAUCE_TOMATO_PRICE;
}

switch (userTopping) {
    case 'mushrooms':
        topping = 'Mushrooms';
        totalPrice += TOPPING_MUSHROOMS_PRICE;
        break;
    case 'olives':
        topping = 'Olives';
        totalPrice += TOPPING_OLIVES_PRICE;
        break;
    default:
        topping = 'Pepperoni';
        totalPrice += TOPPING_PEPPERONI_PRICE;
        break;
}

const confirmOrder = confirm(
    'Your pizza costs $' +
        totalPrice.toFixed(2) +
        '. Do you want to place the order?',
);

//pizza is only output if user confirms
if (confirmOrder) {
    alert('Thank you! Your pizza is on the way!');
    card.innerHTML =
        '<h2 style="font-size: 1.5rem">Your Order</h2>' +
        '<div>' +
        '<p><span>Crust:</span> ' +
        crust +
        '</p>' +
        '<p><span>Sauce:</span> ' +
        sauce +
        '</p>' +
        '<p><span>Topping:</span> ' +
        topping +
        '</p>' +
        '<p><span>Total:</span> $' +
        totalPrice.toFixed(2) +
        '</p>' +
        '</div>';
} else {
    alert('Order cancelled.');
    card.innerHTML = '';
}
