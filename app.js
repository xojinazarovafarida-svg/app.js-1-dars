// Number methods
 let num = 1_000_000;
 let myNum = 6.99
 //rounding
 console.log(Math.round(myNum)); //normal yaxlitlash
 console.log(Math.floor(myNum)); //pastga qarab yaxlitlash
 console.log(Math.ceil(myNum)); //yuqoriga qarab yaxlitlash
 console.log(Math.trunc(myNum)); //sonning butun qismini qaytaradi
 
 //isNaN - number bo'lmagan malumot turimi
 //NaN -Not a Number
 console.log(isNaN("str"));
 console.log(NaN === NaN);
 
 //isFinite - cheksizmi
 console.log(isFinite(10));
 console.log(isFinite(Infinity));
 console.log(isFinite('str'));
 
 //toFixed
 let num2 = 12.3456789123456
 console.log(+num2.toFixed(3));
 
 //parseInt va parseFloat
 console.log(parseInt('1.00.00.0.00.9')); //butun qismni ajratadi
 console.log(parseFloat('101.9')); // butun va qoldiq qismni ajratadi
 

 // max, min, pow
 console.log(Math.max(1, 2, 3, 4, 5 ,6 ));
 console.log(Math.min(1, 2, 3, 4, 5 ,6 ));
 console.log(Math.pow(2,3));
 console.log(2**3);
 

 //random 
 console.log(Math.round(Math.random() * 1)); //0 va bir sonlari orasidagi tasodifiy sonlar
