// Input events update the greeting; focus and blur track entering and leaving the field.
const nameInput = document.querySelector('#name');
const nameHelp = document.querySelector('#name-help');
const greeting = document.querySelector('#greeting');

nameInput.addEventListener('input', (event) => {
    greeting.textContent = 'Hello, ' + event.target.value + '!';
});

nameInput.addEventListener('focus', () => {
    nameHelp.textContent = 'Type your name to update the greeting.';
});

// The blur event fires when the field loses focus.
// Not a css blur event.
nameInput.addEventListener('blur', () => {
    nameHelp.textContent = 'You left the name field.';
});

// Mouse events fire when the pointer enters or leaves the box.
const mouseBox = document.querySelector('#mouse-box');
const mouseMessage = document.querySelector('#mouse-message');

mouseBox.addEventListener('mouseenter', () => {
    mouseBox.style.backgroundColor = 'lightcoral';
    mouseMessage.textContent = 'The pointer is inside the box.';
});

mouseBox.addEventListener('mouseleave', () => {
    mouseBox.style.backgroundColor = 'lightblue';
    mouseMessage.textContent = 'The pointer is outside the box.';
});

// The change event provides the newly selected value.
const color = document.querySelector('#color');
const colorMessage = document.querySelector('#color-message');

color.addEventListener('change', (event) => {
    colorMessage.textContent = 'You chose ' + event.target.value + '.';
    colorMessage.style.color = event.target.value;
});

// The event object tells us which key was pressed.
const keyInput = document.querySelector('#key-input');
const keyMessage = document.querySelector('#key-message');

keyInput.addEventListener('keydown', (event) => {
    keyMessage.textContent = 'Last key pressed: ' + event.key;
    keyInput.value = ''; // Clear the input field.
});

// A checkbox's checked property controls whether the note is hidden.
const showNote = document.querySelector('#show-note');
const note = document.querySelector('#note');

showNote.addEventListener('change', (event) => {
    note.hidden = !event.target.checked;
});
