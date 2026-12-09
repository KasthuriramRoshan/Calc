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