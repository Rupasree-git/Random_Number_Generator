# Random Number Generator (JavaScript)

***A simple project that generates a random number when a button is clicked.***

## Features
- Selects the button and heading using `querySelector`
- Logs the initial heading text to the console
- Generates a random integer between **0 and 9**
- Updates the `<h1>` text dynamically on every button click

## Code
```js
const button = document.querySelector("button");
const text = document.querySelector("h1");

console.log(text.textContent);

button.addEventListener('click', () => {
    text.textContent = `Random no ${parseInt(Math.random() * 10)} is generated`;
});
