
//#ymAmN2xJ
// Створити форму з трьома полями для name, surname, age та кнопкою. При натисканні на кнопку зчитати дані <br>
// полів, та вивести об’єкт в документ. Іншими словами : заповнили форму, натиснули кнопку, під формою <br>
// з’явився блок з вашим об’єктом
         const someForm = document.forms.someForm;
const target =  document.getElementById('target');
         someForm.addEventListener('submit', (e)=> {
             e.preventDefault();
         const nameValue = someForm.name.value;
         const surnameValue = someForm.surname.value;
         const ageValue = +someForm.age.value;
        // const sendButton = someForm.sendButton;
        // console.log(sendButton);
         //sendButton.addEventListener('click', ()=>{
          let obj = {nameValue, surnameValue, ageValue};
          console.log(obj);

         // document.getElementById('target');
          target.innerText = obj.nameValue + ' '  + obj.surnameValue + ' ' + obj.ageValue ;
         });
