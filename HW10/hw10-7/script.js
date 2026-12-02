//#RbQGnH5DuC
// В localStorage зберігаються масиви. Вам потрібно зробити функцію, які дістає<br>
// потрібний вам масив з localStorage та додає в нього об’єкт
// сигнатура функції –
// addToLocalStorage(arrayName:string,objToAdd:any{}):void
//
function addToLocalStorage(arrayName, objToAdd) {
    const IsItem = localStorage.getItem(arrayName)
  if  (!IsItem) {
     throw new Error('there is no such array');
  }
  const array = JSON.parse(IsItem);
  if (typeof objToAdd === 'object') {
      array.push(objToAdd);
  }
  const jsonArray = JSON.stringify(array);
localStorage.setItem(arrayName, jsonArray);
}
addToLocalStorage('sessionsList', {});