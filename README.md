# Ex.06 Design of a Standard Calculator
## Date:09-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
calc.html
```
<html>
    <head>
        <title>Calculator</title>
        <link rel="stylesheet" href="calc.css">
        <script src="calc.js"></script>
    </head>
<body>
    <header>
            <a>CALCULATOR</a>
    </header>
 <div class="calculator">
        <input type="text" id="display" readonly>

        <div class="keys">
            <button class="remove" onclick="DeleteAll()">C</button>
            <button class="remove" onclick="DeleteLast()">DEL</button>
            <button class="function" onclick="add('%')">%</button>
            <button class="function" onclick="add('/')">/</button>

            <button onclick="add('7')">7</button>
            <button onclick="add('8')">8</button>
            <button onclick="add('9')">9</button>
            <button class="function" onclick="add('*')">*</button>

            <button onclick="add('4')">4</button>
            <button onclick="add('5')">5</button>
            <button onclick="add('6')">6</button>
            <button class="function" onclick="add('-')">-</button>

            <button onclick="add('1')">1</button>
            <button onclick="add('2')">2</button>
            <button onclick="add('3')">3</button>
            <button class="function" onclick="add('+')">+</button>

            <button onclick="add('0')">0</button>
            <button onclick="add('.')">.</button>
            <button class="result" onclick="calculate()">=</button>
        </div>
    </div>
    
     <footer>
        <p>&copy; KASTHURIRAM ROSHAN G B - (26018672)</p>
    </footer>
</body>
</html>
```

calc.css
```
header {
    display: flex;
    justify-content: center;
    position: fixed;
    top: 0;
    width: 100%;
    padding: 10px;
    background-color: grey;
    color: white;
}
 
body {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: white;
}
 
.calculator {
    width: 250px;
    padding: 15px;
    background-color: lightblue;
    border: 1px solid gray;
    border-radius: 10px;
}
 
#display {
    box-sizing: border-box;
    width: 100%;
    height: 50px;
    margin-bottom: 15px;
    padding: 10px;
    font-size: 28px;
    text-align: right;
    background-color: white;
    border: 1px solid gray;
    border-radius: 10px;
}
 
.keys {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}
 
button {
    height: 55px;
    font-size: 20px;
    color: black;
    background-color: whitesmoke;
    border: none;
    border-radius: 10px;
}
 
.function {
    color: white;
    background-color: darkblue;
}
 
.remove {
    color: white;
    background-color: red;
}
 
.result {
    color: white;
    background-color: darkgreen;
}
 
footer {
    display: flex;
    justify-content: center;
    position: fixed;
    bottom: 0;
    width: 100%;
    padding: 2 px;
    background-color: grey;
    color: white;
}
```

calc.js
```
function add(value) {
            document.getElementById('display').value += value;
        }
function DeleteAll() {
            document.getElementById('display').value = '';
        }
function calculate() {
            const display = document.getElementById('display');
           display.value = eval(display.value);
       }
function DeleteLast() {
    let display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}
```

## OUTPUT:
![alt text](<Screenshot (81).png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
