// Output fields
const outputTitle = document.querySelector('#output-title');
const outputName = document.querySelector('#output-name');
const outputEmail = document.querySelector('#output-email');

const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    //prevents the screen from refreshing on submitting
    //https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
    e.preventDefault();

    // Old way first
    // const name = document.querySelector('#name').value;
    // const email = document.querySelector('#email').value;
    // const book = document.querySelector('#book').value;

    // outputName.textContent = name;
    // outputEmail.textContent = email;
    // outputTitle.textContent = book;

    // New way using FormData
    // FormData: https://developer.mozilla.org/en-US/docs/Web/API/FormData
    const formData = new FormData(form);

    outputName.textContent = formData.get('name');
    outputEmail.textContent = formData.get('email');
    outputTitle.textContent = formData.get('book');
});

//When the user leaves the name input field
document.querySelector('#name').addEventListener('blur', (e) => {
    // Get user input value
    const name = e.target.value;
    if (name.length <= 2) {
        alert('Name must be at least 3 characters long.');
        //Return user to field
        e.target.focus();
    }
});
