# 🎄 Christmas Sliding Puzzle Web Application

## 📌 Project Overview
The **Christmas Sliding Puzzle** is a browser-based interactive web game where users rearrange scrambled image tiles to reconstruct a complete Christmas-themed picture. The objective is to solve the puzzle as quickly as possible while tracking time and moves. Upon completion, users can save their score to a local leaderboard.

This project was developed using **HTML, CSS, and JavaScript**, with no external libraries or backend services required.

---

## 🧩 Features
- Start button to begin the game and timer  
- Sliding tile puzzle with one empty space  
- Scramble button to further randomize tiles  
- Reset button to return to the original scrambled state  
- Finish button enabled **only after the puzzle is solved**  
- Timer and move counter  
- Name input prompt after solving the puzzle  
- Persistent leaderboard using `localStorage`  
- Multiple Christmas-themed images (Tree, Snowman, Santa)  
- Smooth sliding animations  
- Shake animation for invalid tile moves  
- Hover effects and visual highlights for leaderboard rankings  

---

## 🛠️ Technologies Used
- **HTML5** – structure and layout  
- **CSS3** – styling, animations, and responsiveness  
- **JavaScript (Vanilla JS)** – game logic, DOM manipulation, timer, leaderboard  

---

## ▶️ How to Run the Project

### Option 1: Using VS Code (Recommended)
1. Open **Visual Studio Code**
2. Open the project folder:
   ```
   christmas-sliding-puzzle
   ```
3. Ensure the folder contains:
   ```
   index.html
   app.js
   README.md
   ```
4. Install **Live Server** extension (by Ritwick Dey)
5. Right-click `index.html` → **Open with Live Server**

The application will open in your browser.

---

### Option 2: Direct Browser Launch
- Double-click `index.html`
- The game will run in any modern browser (Chrome, Edge, Firefox)

---

## 🧪 How to Play
1. Click **Start** to begin the timer  
2. Click tiles adjacent to the empty space to slide them  
3. Use **Scramble** to randomize further (optional)  
4. Use **Reset** to return to the original scrambled image  
5. Solve the puzzle completely  
6. Click **Finish**  
7. Enter your name to save your time to the leaderboard  

---

## 🧠 AI Usage Disclosure

Artificial Intelligence tools were used **as a development assistant** during this project.

### How AI was used:
- Assisting with **code structuring and organization**  
- Helping debug CSS layout and rendering issues  
- Improving readability and clarity of JavaScript logic  
- Generating initial UI styling ideas and animations  
- Drafting documentation (README) and improving clarity  

### Academic Integrity Statement
All game logic, structure, and final implementation decisions were **understood, reviewed, and manually integrated** by the developers. AI was used responsibly as a **support tool**, not as a substitute for learning or independent work.

---

## 📋 Project Requirements Mapping

| Requirement | Status |
|------------|--------|
Start button with timer | ✅ |
Scramble image | ✅ |
Reset to original scramble | ✅ |
Finish only after solved | ✅ |
Username input | ✅ |
Leaderboard with ranking | ✅ |
Hover effects | ✅ |
Sliding animation | ✅ |
Shake animation | ✅ |
Multiple images | ✅ |

---

## 💾 Data Persistence
- Leaderboard data is stored using browser `localStorage`
- Scores persist even after refreshing the page
- Data is stored locally on the user’s device only

---

## 📎 Notes
- No external dependencies required  
- No backend or server needed  
- Works offline once loaded  

---

## 👤 Authors
- **Aasrith Mandava**
- **Pranav Chowdary Nagothu**

Course: Web Application Development  
Project: Christmas Sliding Puzzle
