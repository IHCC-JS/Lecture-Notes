---
title: LU03 - Demo
---

# LU03 - Demo

I have two demos for you to look at this unit.
These demos are made up of some old projects from a previous version of this class.
And a simple game made by a YouTuber I watch.

## Snake Example

You have all played snake so I will skip the description of the game.

This game is a bit more advanced then what we have covered so far, but it is a good example of how to use events and functions together to create an interactive game. The project uses a [`canvas`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas) element.

![Snake Game Gif](snake/snake.gif)

> This example was created by [MattKC](https://www.youtube.com/watch?v=ExwqNreocpg).

## Random Number Generator

While a little less fun then snake, this example is a better example of how to use events given our current knowledge. The project allows the user to enter a number between 1 and 100 and then click a button.

Once the user clicks the button, the program will generate the number of boxes specified by the user.
Each box will have a random number between 1 and 100.
The number of the box while be determined by if the number is even, odd, or prime.

```mermaid
flowchart TD
    A[User enters 10 and clicks the button] --> B[Loop 10 times]
    B --> C[Generate random number 1-100]
    C --> D{Check number}
    D -->|Prime| E[Prime color]
    D -->|Even| F[Even color]
    D -->|Odd| G[Odd color]
    E --> H[Add colored box to page]
    F --> H
    G --> H
    H -->|More boxes?| B
    H -->|Done| I[10 boxes shown]
```

Example boxes for an input of 10:

| Number | Category |
| ------ | -------- |
| 43     | Prime    |
| 39     | Odd      |
| 10     | Even     |
| 84     | Even     |
| 10     | Even     |
| 3      | Prime    |
| 51     | Odd      |
| 93     | Odd      |
| 24     | Even     |
| 7      | Prime    |

![Random Number Generator UI](random-number-generator/random-number-generator.webp)

> This example was created by Devin Johnson. A former student of mine.
