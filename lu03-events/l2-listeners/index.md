---
title: L2 - Event Listeners
---

# L2 Event Listeners

<!-- Skip over the keyboard-listener.html example. -->

https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListeners

1. An event listener waits for an event and runs a function when the event happens.
2. The event object gives us information about the event. For example, `event.target.value` gets the current value of an input element.
3. Event handlers can use variables to remember state between events.
4. We can attach different listeners to different elements on the same page.

## App Lifecycle

A flowchart shows the initial page setup and the event-driven loop:

```mermaid
flowchart TD
    HTML["HTML"] --> DOM["Browser builds the DOM"]
    DOM --> Setup["JavaScript initializes state and adds event listeners"]
    Setup --> Display["Display the initial page"]
    Display --> Action["User interacts with the page"]
    Action --> Event["Browser fires an event"]
    Event --> Handler["Event listener runs a handler"]
    Handler --> State["Handler reads or updates state"]
    State --> Update["Handler updates the DOM if needed"]
    Update --> Action
```

## Typing Speed Example

Build [typing-speed.html](typing-speed.html). The JavaScript is inside the HTML page. Add each part one at a time:

- Feel free to skip any CSS/Tailwind styling.
- Build HTML.
- Add internal `<script>` tag.
- Add hard coded target text and word count.
- Set up state variables for the game.
- Find the elements in the DOM.
- Display the target text in the page.
- Add an event listener to the input area.
    - Get what the user typed.
    - Check if the game just started (if this is the first letter typed). And if so start the timer.
    - Check if the user finished typing the target text.
    - If finished, calculate the time taken and words per minute.
- Add an event listener to the restart button.
    - Reset the game state and clear the input area.

> Code for the finished example can be found [in the Git Repo](https://github.com/IHCC-JS/Lecture-Notes/tree/main/lu03-events/l2-listeners/typing-speed.html).
