//DATES

let myDate = new Date();
console.log(myDate.toString());

// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate)

// let mycreateddate = new Date(2025,0,12,5,3)
// let mycreateddate = new Date("2025-01-23")
let mycreateddate = new Date("01-14-2025")
// console.log(mycreateddate.toLocaleString());


let mytimestamp=Date.now()
// console.log(mytimestamp);
// console.log(mycreateddate.getTime());

console.log(Math.floor(Date.now()/1000));

let newdate = new Date()
console.log(newdate.getMonth()+1);

// `${newDate.getDay()} and the time`

newdate.toLocaleString('default',{
    weekday: "long"
})