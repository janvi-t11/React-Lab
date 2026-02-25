import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [showScientific, setShowScientific] = useState(false);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);
    if (prevValue === null) {
      setPrevValue(current);
    } else if (operation) {
      const result = calculate(prevValue, current, operation);
      setDisplay(String(result));
      setPrevValue(result);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      case '^': return Math.pow(a, b);
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && prevValue !== null) {
      const result = calculate(prevValue, parseFloat(display), operation);
      setDisplay(String(result));
      setPrevValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
    setNewNumber(true);
  };

  const handlePlusMinus = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handleScientific = (func) => {
    const current = parseFloat(display);
    let result;
    switch (func) {
      case 'sin': result = Math.sin(current * Math.PI / 180); break;
      case 'cos': result = Math.cos(current * Math.PI / 180); break;
      case 'tan': result = Math.tan(current * Math.PI / 180); break;
      case 'log': result = Math.log10(current); break;
      case 'ln': result = Math.log(current); break;
      case 'sqrt': result = Math.sqrt(current); break;
      case 'x²': result = current * current; break;
      case '1/x': result = 1 / current; break;
      case 'e': result = Math.E; break;
      case 'π': result = Math.PI; break;
      case '!': result = factorial(current); break;
      default: result = current;
    }
    setDisplay(String(result));
    setNewNumber(true);
  };

  const factorial = (n) => {
    if (n < 0 || !Number.isInteger(n)) return 'Error';
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  return (
    <div className={`calculator-container ${isDark ? 'dark' : 'light'}`}>
      <div className="calculator">
        <div className="header">
          <div className="student-info">
            <span className="name">Janvi Thakre</span>
            <span className="roll">BT23F05F066</span>
          </div>
          <div className="controls">
            <button onClick={() => setShowScientific(!showScientific)} className="mode-btn">
              {showScientific ? 'Basic' : 'Scientific'}
            </button>
            <button onClick={() => setIsDark(!isDark)} className="theme-btn">
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
        
        <div className="display">{display}</div>
        
        {showScientific && (
          <div className="scientific-row">
            <button onClick={() => handleScientific('sin')} className="btn-sci">sin</button>
            <button onClick={() => handleScientific('cos')} className="btn-sci">cos</button>
            <button onClick={() => handleScientific('tan')} className="btn-sci">tan</button>
            <button onClick={() => handleScientific('log')} className="btn-sci">log</button>
            <button onClick={() => handleScientific('ln')} className="btn-sci">ln</button>
            <button onClick={() => handleScientific('sqrt')} className="btn-sci">√</button>
            <button onClick={() => handleScientific('x²')} className="btn-sci">x²</button>
            <button onClick={() => handleOperation('^')} className="btn-sci">x^y</button>
            <button onClick={() => handleScientific('π')} className="btn-sci">π</button>
            <button onClick={() => handleScientific('e')} className="btn-sci">e</button>
          </div>
        )}
        
        <div className="buttons">
          <button onClick={handleClear} className="btn-clear">C</button>
          <button onClick={handlePlusMinus} className="btn-func">±</button>
          <button onClick={handlePercent} className="btn-func">%</button>
          <button onClick={() => handleOperation('÷')} className="btn-op">÷</button>
          
          <button onClick={() => handleNumber('7')} className="btn-num">7</button>
          <button onClick={() => handleNumber('8')} className="btn-num">8</button>
          <button onClick={() => handleNumber('9')} className="btn-num">9</button>
          <button onClick={() => handleOperation('×')} className="btn-op">×</button>
          
          <button onClick={() => handleNumber('4')} className="btn-num">4</button>
          <button onClick={() => handleNumber('5')} className="btn-num">5</button>
          <button onClick={() => handleNumber('6')} className="btn-num">6</button>
          <button onClick={() => handleOperation('-')} className="btn-op">-</button>
          
          <button onClick={() => handleNumber('1')} className="btn-num">1</button>
          <button onClick={() => handleNumber('2')} className="btn-num">2</button>
          <button onClick={() => handleNumber('3')} className="btn-num">3</button>
          <button onClick={() => handleOperation('+')} className="btn-op">+</button>
          
          <button onClick={() => handleNumber('0')} className="btn-num btn-zero">0</button>
          <button onClick={handleDecimal} className="btn-num">.</button>
          <button onClick={handleEquals} className="btn-equals">=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
