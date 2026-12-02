//#j693ca8
// – створити інпут, який приймає вік людини, та кнопку, яка підтверджує дію. При натисканні на кнопку зчитати<br>
// інформацію з інпуту та перевірити вік, чи менше він за 18, та повідомити про це користувача
//

const input= document.getElementById('myInput');
const button = document.getElementById('myBtn');
input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
})
button.addEventListener('click' ,() =>{
    if (input.value === ' '){
        console.log('Будь ласка, введіть Ваш вік');
        return;
    }
    const result = Number(input.value);
    console.log(result);
    if (result < 18){
        console.log ('Ваш вік меньше 18 років');
    } else{
        console.log('Ваш вік 18 або більше років');
    }

    }
    );