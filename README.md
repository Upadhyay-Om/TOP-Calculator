# 🧮 JavaScript Calculator

A simple and stylish calculator built with **HTML, CSS, and Vanilla JavaScript**.  
It supports basic arithmetic operations, decimal numbers, backspace, and clear functionality.

---

## 🚀 Features
- ➕ Addition  
- ➖ Subtraction  
- ✖️ Multiplication  
- ➗ Division (with divide-by-zero error handling)  
- 🔙 Backspace (delete last digit)  
- 🗑️ Clear all (reset calculator)  
- Responsive grid-based UI with modern styling

---

## 📂 Project Structure
TOP-Calculator/
│── index.html # HTML structure
│── style.css # Styling and layout
│── main.js # Calculator logic
│── README.md # Documentation

---

## 🖼️ Preview
The calculator UI looks like this:

- Dark theme display area  
- Number buttons  
- Operation buttons highlighted in orange  
- Equals button in green  
- AC / Backspace in red  

---

## ⚙️ How It Works
1. **HTML** defines the calculator layout using a grid system.  
2. **CSS** adds styling, hover effects, and responsiveness.  
3. **JavaScript** handles the logic:
   - `appendNumber()` → Adds digits/decimal to the current operand.  
   - `chooseOperation()` → Selects an operation (`+ - * ÷`).  
   - `compute()` → Calculates result, with divide-by-zero check.  
   - `clear()` → Resets calculator state.  
   - `backspace()` → Deletes the last digit entered.  
   - `updateDisplay()` → Updates the calculator screen dynamically.  

---

## 🛠️ Usage
1. Clone or download this repository.  
2. Open `index.html` in your browser.  
3. Start calculating! 🎉  

---

## 📝 Example
Input: 12 + 8 ÷ 2
Output: 16

If you try to divide by 0:
Input: 7 ÷ 0
Output: Can't be divided by 0

---

## 🔧 Future Improvements
- Add percentage (%) functionality.  
- Add keyboard support.  
- Add scientific functions (√, ^, sin, cos, etc.).  
- Light/Dark mode toggle.  

---
##> DEMO
https://upadhyay-om.github.io/TOP-Calculator/
