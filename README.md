# Interactive-rating-component
HTML-CSS-JS
# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview
Interactive rating component
### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./Screenshot%202025-11-04%20201503.png)
![](./Screenshot%202025-11-04%20201509.png)
![](./Screenshot%202025-11-04%20201515.png)
![](./Screenshot%202025-11-04%20201521.png)
![](./Screenshot%202025-11-04%20213806.png)

### Links

- Solution URL: (https://github.com/911Sunag/Interactive-rating-component)

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox


### What I learned

```css
.btns button.active{
    color: #181e27;
    background-color: var(--Orange500);
}
```
```js
ratingBtns.forEach(button => {
   button.addEventListener('click' , () => {
        ratingBtns.forEach((r) => r.classList.remove('active'));
        button.classList.add('active');
        selectRating = button.textContent;
   });
});
```

## Author

- Frontend Mentor - [@911Sunag](https://www.frontendmentor.io/profile/911Sunag)

## Acknowledgments

Not responsive have to improve more.
