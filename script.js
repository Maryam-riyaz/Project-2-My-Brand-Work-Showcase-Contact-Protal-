
const toggleBtn = document.getElementById("themeToggle"); /* this will find HTML elemet with id themeToggle and will store it in a variable toggleBtn*/
toggleBtn.addEventListener("click", () => {      
  document.body.classList.toggle("light-theme");    /*it will toggle the CSS class light-theme on body element if class is present it wil remove 
  it or if it is absent then it will add it */
  localStorage.setItem(   /*it will save the current theme choice into browser local Storage*/
    "theme",  
    document.body.classList.contains("light-theme") ? "light" : "dark"
  );
  const isLight = document.body.classList.contains("light-theme"); /*at here the variable is true if body has light-theme otherwise it is set as false*/
  toggleBtn.textContent = isLight ? "🌙" : "🌞"; /* it will change the button text based on the theme */
});

const typedTextSpan = document.querySelector(".typed-text"); /*it will select HTML element with class name typed-text */
const textArray = ["Software Engineer", "Mentor", "Comedian", "Runner"]; /*array of strings are defined here */
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; /*pause after the word is fully typed*/
let textArrayIndex = 0; /*tracks which word is been typed*/
let charIndex = 0; /*tracks which alphabet/character been typed*/

function type() {
  if (charIndex < textArray[textArrayIndex].length) {  /*Checks if there are more characters left to type in the current word.*/
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex); /* Adds the next character to the displayed text.*/
    charIndex++; /*moves to next character */
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay); /*if the word is fully typed then wait and then erase it */
  }
}

function erase() {
  if (charIndex > 0) {  /*Checks if there are characters left to erase*/

    typedTextSpan.textContent = textArray[textArrayIndex].substring(
      0,
      charIndex - 1
    );
    charIndex--; /*going backward */
    setTimeout(erase, erasingDelay); /*after a short delay calls erase again*/
  } else {
    textArrayIndex++;
    if (textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay); /*start typing the next word */
  }
}

/*it will wait until HTML file is fully loaded  */

document.addEventListener("DOMContentLoaded", function () {
  if (textArray.length) setTimeout(type, newTextDelay); /*it will start typing animation after a short delay*/
});