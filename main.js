class Calculator {
    constructor(previousdisplayTextcontext,currentdisplayTextcontext) {
        this.previousdisplayTextcontext =previousdisplayTextcontext;
        this.currentdisplayTextcontext = currentdisplayTextcontext;
        this.clear()
    }
    clear(){
        this.currentOperand = ''
        this.previousOperand = ''
        this.operation = undefined;
    }
    backspace(){
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }
    appendNumber(number){
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }
    chooseOperation(operation){ 
        if (this.currentOperand === '') return;
        if (this.previousOperand !== ''){
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }
    compute(){
        let computation;
        const prev = parseFloat(this.previousOperand);
        const curr = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(curr)) return;
        switch (this.operation) {
            case '+':
                computation = prev + curr;
                break;
            case '-':
                computation = prev - curr;
                break;
            case '*':
                computation = prev * curr;
                break;
            case '÷':
                if (curr === 0){
                    this.currentOperand = "Can't be divided by 0";
                    this.operation = undefined;
                    this.previousOperand = '';
                    return;
                }else {
                    computation = prev / curr;
                    break;  
                }
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }
    
    
    updateDisplay(){
    if (isNaN(this.currentOperand)) {
        this.currentdisplayTextcontext.innerText = this.currentOperand;
    } else {
        this.currentdisplayTextcontext.innerText = 
            this.getDisplayNumber(this.currentOperand);
    }

    if (this.operation != null) {
        this.previousdisplayTextcontext.innerText = 
            `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
    } else {
        this.previousdisplayTextcontext.innerText = this.getDisplayNumber(this.previousOperand);
    }
    }

    getDisplayNumber(number){
    const stringNumber = number.toString()
    const integerDigits = parseFloat(stringNumber.split('.')[0])
    const decimalDigits = stringNumber.split('.')[1]
    let integerDisplay
    if (isNaN(integerDigits)) {
      integerDisplay = ''
    } else {
      integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 })
    }
    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`
    } else {
      return integerDisplay
    }
    }    
}
const numberBtn = document.querySelectorAll('[data-number]');
const operationBtn = document.querySelectorAll('[data-operation]');
const equalsBtn = document.querySelector('[data-equals]');
const deleteBtn = document.querySelector('[data-all-clear]');
const backspaceBtn = document.querySelector('[data-backspace]');
const previousdisplayTextcontext = document.querySelector('[data-previous-operand]');
const currentdisplayTextcontext = document.querySelector('[data-current-operand]');
const calculator = new Calculator(previousdisplayTextcontext,currentdisplayTextcontext);

numberBtn.forEach(button =>{
    button.addEventListener('click',() => {
        calculator.appendNumber(button.innerText)
        calculator.updateDisplay();
    })
})
operationBtn.forEach(button =>{
    button.addEventListener('click',() => {
        calculator.chooseOperation(button.innerText)
        calculator.updateDisplay();
    })
})
deleteBtn.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
})
equalsBtn.addEventListener('click',button =>{
    calculator.compute()
    calculator.updateDisplay()
})
backspaceBtn.addEventListener('click', button => {
    calculator.backspace();
    calculator.updateDisplay();
})