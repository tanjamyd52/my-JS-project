//#sH8c4er
// – Створити довільний елемент з id = text та створити кнопку.Використовуючи <br>
// JavaScript, зробіть так, щоб при натисканні на кнопку зникав елемент з id=”text”.
//
const button = document.getElementById('btn');
//або без id const buttons = document.getElementByTagName('button');
// const button = buttons[0];
//button.onclick = function () {
  // document.getElementById('text').remove() ;
   const div =  document.getElementById('text');

button.addEventListener('click', ()=> {
   //const div = document.getElementById('text');
  // div.style.display = 'none';
    div.classList.toggle("hidden");
    button.textContent = div.classList.contains('hidden') ?  'Show' : 'hide';

});



