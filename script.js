console.log('Hello world')

const yearInput = document.querySelector('.year__input')
const dayInput = document.querySelector('.day__input')
const monthInput = document.querySelector('.month__input')

const arrowLog = document.querySelector('.log__arrow');

const labelYear = document.querySelector('.year');
const labelMonth = document.querySelector('.month');
const labelDay = document.querySelector('.day');

//yearInput = Number(yearInput.value)
//dayInput = Number(dayInput.value)
//monthInput = Number(monthInput.value)

console.log(yearInput)




arrowLog.addEventListener('click', function (e) {
 e.preventDefault()
 // const userAge = new Date(+year, +month, +day);
 
 
let year = yearInput.value;
let month = monthInput.value;
let day = dayInput.value;

const userAge = new Date(+year, +month - 1, +day);


console.log(year, month, day)
console.log(userAge);



const current = new Date()

 const currYear = current.getFullYear()
const currMonth = current.getMonth();
const currDay = current.getDate()
console.log(currYear, currMonth, currDay)


const diffYear = current.getTime() - userAge.getTime();
console.log(new Date(diffYear))
console.log(diffYear / (1000 * 60 * 60 * 24 * 365.25))
console.log((diffYear % (1000 * 60 * 60 * 24 * 365.25)) / 1000 * 60 * 60 * 24 )


// if(yearInput && monthInput && dayInput && +yearInput < currDate.getFullYear() && +monthInput < 12 && +dayInput < 31){
//  console.log('Proceed')
 
//  console.log(userAge)
// labelYear.textContent = currYear;
// labelMonth.textContent = currMonth + 1;
// labelDay.textContent = currDay;
 
// } else {
//  console.log('cant proceed')
// }

 
})

// const userDateArr = [year, month, day]

// const currDate = new Date();


// const currYear = currDate.getFullYear()
// const currMonth = currDate.getMonth()
// const currDay = currDate.getDay()

// labelYear.textContent = currYear;
// labelMonth.textContent = currMonth+ 1;
// labelDay.textContent = currDay;