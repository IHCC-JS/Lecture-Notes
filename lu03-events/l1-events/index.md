---
title: L1 - Intro to Events
---

# Intro to Events

https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events

1. Events are things that happen on your web page that your code can respond to.
2. For example:
    - The user selects, clicks, or hovers the cursor over a certain element.
    - The user chooses a key on the keyboard.
    - The user resizes or closes the browser window.
    - A web page finishes loading.
    - A form is submitted.
    - A video is played, paused, or ends.
    - An error occurs.
3. To react to an event, you attach an event handler to it. This is a block of code (usually a JavaScript function) that
   runs when the event fires.
4. There are many different types of events.
    - https://developer.mozilla.org/en-US/docs/Web/Events
5. We can listen for events on HTML elements using `.addEventListener()`.

## Event Playground

Build [event.html](event.html) with the JavaScript in [script.js](https://github.com/IHCC-JS/Lecture-Notes/tree/main/lu03-events/l1-events/script.js). Add each demo one at a time:

1. Use `input` to update a greeting as a name is typed. Look at the event object and `event.target.value`.
2. Use `focus` and `blur` to change a help message when the name field is entered or left.
3. Use `mouseenter` and `mouseleave` to change a box's color and a message.
4. Use `change` on a dropdown to display the selected color.
5. Use `keydown` to display the pressed key from `event.key`.
6. Use `change` on a checkbox to show or hide a note with `event.target.checked`.
