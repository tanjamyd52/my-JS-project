// Є масив coursesArray котрий лежить в arrays.js (на цей момент ви вже знаєте<br>
//  де він знаходиться)
//  Створити для кожного елементу масиву свій блок, блок розділити блоками,<br>
//  в яких будуть зберігатись значення окремих властивостей, для властивості
//  modules зробити список з елементами
//  Приклад структури знаходиться у файлі example.png, який лежить в папці з
//  поточним файлом
//
 let coursesArray = [
     {
        title: 'JavaScript Complex',
         monthDuration: 5,
         hourDuration: 909,
         modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'node.js']
     },
    {
         title: 'Java Complex',
         monthDuration: 6,
         hourDuration: 909,
         modules: ['html',
             'css',
             'js',
             'mysql',
            'mongodb',
             'angular',
             'aws',
             'docker',
             'git',
             'java core',
             'java advanced']
     },
     {
         title: 'Python Complex',
         monthDuration: 6,
         hourDuration: 909,
         modules: ['html',
             'css',
             'js',
             'mysql',
             'mongodb',
             'angular',
             'aws',
             'docker',
            'python core',
             'python advanced']
    },
     {
         title: 'QA Complex',
         monthDuration: 4,
         hourDuration: 909,
         modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'git', 'QA/QC']
     },
     {
         title: 'FullStack',
         monthDuration: 7,
         hourDuration: 909,
         modules: ['html',
             'css',
             'js',
             'mysql',
             'mongodb',
             'react',
             'angular',
             'aws',
             'docker',
             'git',
            'node.js',
             'python',
             'java']
    },
     {
         title: 'Frontend',
         monthDuration: 4,
         hourDuration: 909,
         modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'sass']
     }
 ];


// Контейнер у вашому HTML, куди ми додамо результат (наприклад, <div id="courses"></div>)
const coursesContainer = document.getElementById('courses');

coursesArray.forEach(course => {
    // 1. Створюємо блок для самого курсу
    const courseDiv = document.createElement('div');
    // 2. Додаємо заголовок курсу
    const title = document.createElement('h2');
    const form = document.createElement('form');
    form.style.display = 'flex';
    form.style.flexDirection = 'column';
    form.style.gap = '20px';
    form.style.maxWidth = '300px';
    const input = document.createElement('input');
    input.type = 'text';
    title.innerText = `title:'${course.title}'`;
    input.value = title.innerText;
    form.appendChild(input);
    courseDiv.appendChild(form);
    //3.формуємо властивості курсу
    const form1 = document.createElement('form');
    form1.style.display = 'flex';
    form1.style.flexDirection = 'column';
    form1.style.gap = '20px';
    form1.style.maxWidth = '300px';
    const input1 = document.createElement('input');
    input1.type = 'text';
    const p = document.createElement('p');
    p.innerText = `monthDuration:'${course.monthDuration}' , hourDuration:'${course.hourDuration}'`;
    input1.value = p.innerText;
    form1.appendChild(input1);
    courseDiv.appendChild(form1);
    // 4. Створюємо батьківський тег списку (<ul>)
    const ul = document.createElement('ul');
    ul.innerText = `modules:`;
    // 5. Перебираємо масив модулів та створюємо для кожного тег <li> (ліжку)
    course.modules.forEach(module => {
        const li = document.createElement('li');
        li.innerText = `'${module}'`;
        ul.appendChild(li); // додаємо ліжку в список
    });

    // 6. Додаємо готовий список модулів у блок курсу
    courseDiv.appendChild(ul);

    // 7. Виводимо все на сторінку
    document.body.appendChild(courseDiv);
});
