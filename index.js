// 1. Convert the string "123" to a number and add 7. (0.5 Grade)

// let x="123"

// console.log(Number(x) +7);    //concept "converion "











// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid" 

//  let x=0;
// if (x==0){

//     console.log("invaild");
    
// }  else
// {

//     console.log("vaild");
// }









// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9





// for (let x= 1; x<=10; x++){

//     if ( x % 2 === 0){
//      continue;   //meaning  skip condition 
//     }
//     console.log(x);
    
// }






// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]




// let arr =[1,2,3,4,5,6,7,8,9,10]
// let result = arr.filter(a=> a % 2 ==0)   // fillter by5od function (arrow functin ) w condition
//  return console.log(result);














// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]


// let arr1 = [1,2,3];
// let arr2 =[4,6,9];

// let FinalArr =[...arr1,...arr2];
// console.log(FinalArr);




// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

// function daysofweek(num){
//     switch(num ){

// case 1:
//     return "sunday"

  

// case 2:
//     return "monday"


//     case 3:
//         return "thuesday"

//     case 4 : 

//     return "wedenday"
    
    
//     case 5:
//         return "thuursday"

//     case 6:
//         return "friday"
        

//         case 7:
//             return "saturday"
//     }    
// }



// console.log(daysofweek(7));




// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]


// let arr =["a", "ab", "abc" ,"abcd" ,"abcde"]



// let result = arr.map(a=> a.length)   map zy for loop bt3dy 3la kol element goa el array w used arrow function 
// console.log(result);














// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

//Solution

// let ayhaga=function(x){

//  if (x%3===0 && x%5===0){
// return  console.log("Divisible by both");

// }
// else{
//     console.log("not divide ");
    
// }


// }

// console.log(ayhaga(0.4));









// // 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// // • Input Example: 5
// // • Output Example: 25



// let ayhaga = n=>(n*n)
// console.log( ayhaga(5));




// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old' 


// let person ={
//     namep : 'dalia',
//      age :22,
//      major :'copmoter science'
// }

// function formattesString({namep ,age,major})   //3amalia destrurcting ll  object gwa function usting {} ka2nk frtyhom 

// {

//     return `My Name Is  ${namep}  have ${age} years old majord is ${major} `
// }

// console.log(formattesString(person));




// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15



// function sum(...numbers){   // rest oprator by5le  el function ta5od ay 3dad mn argu w to7taha gwa array

// return  numbers.reduce((total,curent)=> total + curent )   // reduce function bta5od arrow function t7ot el total gm3 el array w el current howa el element ely bta5odha delwa2ty w bt3mlhom gm3 ba3d kda btrg3 el total

// }
// console.log(sum (1,2,6,8,3));









// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”



// function Success(){


// }






// a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7


// let arr=[1,4,89,4,6,2]


// function largestNumber(arr){

//     return Math.max(...arr)   // using spread oprator  tfrt wahda wahda ll array w Math.max btrg3 akbr  number fl array
// }

// console.log(largestNumber(arr))




// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]



// let person ={
//     namep : 'dalia',
//      age :22,
//      major :'copmoter science'
// }

// function objKey(obj){
//     return Object.keys(obj) // Object.keys btreg3 array feha kol el keys bta3t el object
// }
// console.log(objKey(person));






// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"] 



// let str ="The quick brown fox"
// function splitString(str){
//     return str.split(" ")  // split btfrt el string 3la 7asab el 7aga ely enta 3ayzha w hna frtnaha 3la space
// }
// console.log(splitString(str));





