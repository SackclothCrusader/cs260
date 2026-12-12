# BeBoard

[My Notes](notes.md)

Be bored. Be better. Bespoke.

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch

BeBoard is a web application that is developed to train people in any skill they wish to acquire in a gamified format. Each task fills a square on a board, which is selected at random and functions as a bingo-like game with extra points awarded for daily consistency. The boards have varying sizes, themes, and time formats. For those who wish to give it a try, boards that can be completed in 5 minutes are included. For those who want help with habit building, a 90 day board is available, where a random task on the board will be selected for each day.

Sometimes self improvement requires one to unplug, and be bored.

### Design

![Design image](RoughOutline.jpeg)

The design will be minimal and should be calming. The main feature is prominently displayed on the front page, and has an easy to use UI. Clicking on a card will show the full challenge. When a challenge is started, it will automatically open one and set a time limit to complete the task in. This timer will countdown server side.

```mermaid
erDiagram
    USERS ||--o{ BOARDS : creates
    USERS ||--o{ SCORES : submits
    BOARDS ||--o{ TILES : contains
    BOARDS ||--o{ SCORES : has

    USERS {
        int id
        string username
    }

    BOARDS {
        int id
        string name
        int size
    }

    TILES {
        int id
        string word
    }

    SCORES {
        int id
        int time_seconds
    }
```

### Key features

- Gamified task boards that award points upon task completion in a bingo-style game
- Live-updating leaderboard
- Premade boards and the ability to make your own board, each with varying completion time and size

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - Webpage layout/ structuring. Information pages and page layouts will be dictated by HTML.
- **CSS** - Cool/ calming colors, with a minimal design. One or many of the following themes should be included: black, grey, blue, green.
- **React** - Board webapp functionality will be done in JS.
- **Service** -  Users will be able to access boards that they themselves create and/or have progress on. It will use the API at (https://api.crossref.org/works) for scholarly articles regarding attention and self help.
- **DB/Login** - Login to save board progress and custom boards.
- **WebSocket** - A live-updating leaderboard for premade boards and lifetime total score.

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Git commit requirement)
- [X] Proper use of Markdown
- [X] A concise and compelling elevator pitch
- [X] Description of key features
- [X] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [X] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] **Rented EC2 server** - I completed this part of the deliverable.
- [X] **Leased domain name** - I completed this part of the deliverable.
- [X] **Server accessible** from my domain: [https://bebored.click](https://bebored.click) - I completed this part of the deliverable.

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **HTML pages** - I completed this part of the deliverable.
- [X] **Proper HTML element usage** - I completed this part of the deliverable.
- [X] **Links** - I completed this part of the deliverable.
- [X] **Text** - I completed this part of the deliverable.
- [X] **3rd party API placeholder** - I completed this part of the deliverable.
- [X] **Images** - I completed this part of the deliverable.
- [X] **Login placeholder** - I completed this part of the deliverable.
- [X] **DB data placeholder** - I completed this part of the deliverable.
- [X] **WebSocket placeholder** - I completed this part of the deliverable.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Visually appealing colors and layout. No overflowing elements.** - I completed this part of the deliverable.
- [X] **Use of a CSS framework** - I completed this part of the deliverable.
- [X] **All visual elements styled using CSS** - I completed this part of the deliverable.
- [X] **Responsive to window resizing using flexbox and/or grid display** - I completed this part of the deliverable.
- [X] **Use of a imported font** - I completed this part of the deliverable.
- [X] **Use of different types of selectors including element, class, ID, and pseudo selectors** - I completed this part of the deliverable.

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Bundled using Vite** - I replaced all html with Vite/React.
- [X] **Components** - I used components and navlinks instead of <a href>
- [X] **Router** - See above. 

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **All functionality implemented or mocked out** - The create page was turned into an about page, because create functionality was added to the boards page instead. Play allows users to fill out boards and resent them when done. The boards age allows users to select different boards and modify them if they own them. The leaderboard updates from localstorage. Login does a simple local storage without saving passwords.
- [X] **Hooks** - useState in the play.jsx file for initialization (and in many other files). useEffect is also used in play.jsx for the floating score addition animation. 

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Node.js/Express HTTP service** - /service/index.js
- [X] **Static middleware for frontend** - /service/index.js line 14, serve static image resource files.
- [X] **Calls to third party endpoints** - /src/about.jsx uses a server api, which then calls API-NINJA's quotes api.
- [X] **Backend service endpoints** - /service/index.js has multiple backend api endpoints.
- [X] **Frontend calls service endpoints** - Done to call quotes API
- [X] **Supports registration, login, logout, and restricted endpoint** - login.jsx and index.js are used for login. Logging in gives an Authcookie used to verify ability to see various boards.
- [X] **Uses BCrypt to hash passwords** - Password is hashed serverside in index.js

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [ ] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [ ] **Stores data in MongoDB** - I did not complete this part of the deliverable.
- [ ] **Stores credentials in MongoDB** - I did not complete this part of the deliverable.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [ ] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [ ] **Backend listens for WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **Frontend makes WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **Data sent over WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **WebSocket data displayed** - I did not complete this part of the deliverable.
- [ ] **Application is fully functional** - I did not complete this part of the deliverable.
