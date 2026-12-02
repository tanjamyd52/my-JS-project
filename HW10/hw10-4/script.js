//#2VaLt4vDczH
// є сторінка, на якій є блок, в кому знаходиться цифра. Написати код, який<br>
// при кожному перезавантажені сторінки <br>
// буде додавати до неї +1
//
let currentNumber = +localStorage.getItem('number') ;
currentNumber += 1;
localStorage.setItem('number', currentNumber);
document.getElementById('target').innerText = currentNumber;
