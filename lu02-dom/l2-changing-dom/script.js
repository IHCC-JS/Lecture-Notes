// (1) Change title to "City's Best Hot Dogs"
// Using textContent to change the text content of the element
// https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
const mainTitle = document.querySelector('header h1');
mainTitle.textContent = "City's Best Hot Dogs";

// (2) Change the order now button to red
const orderButton = document.querySelector('#hero button');
orderButton.style.backgroundColor = 'red';

// (3) remove the "Our Story" text, not the paragraph
// Using remove() to delete the element from the DOM
// https://developer.mozilla.org/en-US/docs/Web/API/Element/remove
const storyHeading = document.querySelector('#our-story h2');
storyHeading.remove();

// (4) Add a price to the first menu item
const menuCards = document.querySelectorAll('#menu-list > div');
console.log(menuCards);

// Create one price element that we'll reuse
const price = document.createElement('p');
price.style.color = 'green';
price.textContent = '$5.99';
const classicHotDog = menuCards[0];
classicHotDog.appendChild(price);

// (5) Add a new menu item "veggie dog"
const newMenuItem = document.createElement('div');
const veggieImage = document.createElement('img');
veggieImage.src = 'assets/veggie.jpg';
veggieImage.alt = 'Veggie Dog';
veggieImage.style.width = '100%';

const veggieTitle = document.createElement('h3');
veggieTitle.textContent = 'Veggie Dog';

newMenuItem.appendChild(veggieImage);
newMenuItem.appendChild(veggieTitle);
// Add our new menu item
const menuList = document.querySelector('#menu-list');
menuList.appendChild(newMenuItem);
