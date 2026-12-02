//#bq1zkx7WP
// *** (подібне вже було, але...будьте уважні в другій частині)
// створити сторінку з довільним блоком, в середині якого є значення "100грн"
// при перезавантаженні сторінки до значення додається по 10грн,<br>
// але !!! зміна ціни відбувається тільки на перезавантаження, які відбулись пізніше ніж 10 секунд після попереднього.
//  При перезавантаженні, яке відбулось раніше ніж минуло 10 секунд,<br>
//  нічого не відбувається
//
const meaningBlock = document.getElementById('meaning');
const priceKey = 'userMeaning';
const timeKey = 'userMeaningLastUpdate';
const delay = 10000; // 10 секунд у мілісекундах (10 * 1000)

const savedValue = localStorage.getItem(priceKey);
const lastUpdate = localStorage.getItem(timeKey);
const now = Date.now(); // Поточний час у мілісекундах

if (savedValue === null) {
    const initialValue = meaningBlock.textContent.trim();
    localStorage.setItem(priceKey, initialValue);
    localStorage.setItem(timeKey, now);

} else {
        const timePassed = now - Number(lastUpdate);
    if (timePassed > delay) {
    let numericValue = parseInt(savedValue, 10);
    numericValue += 10;
    const updatedValue = `${numericValue} грн`;
    localStorage.setItem(priceKey, updatedValue);
        localStorage.setItem(timeKey, now); // Записуємо новий час оновлення
    meaningBlock.textContent = updatedValue;
} else {
        meaningBlock.textContent = savedValue;
    }
}
