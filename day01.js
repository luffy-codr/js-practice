//User input terminal se lene ke liye node ka build-in module
const readline = require("node:readline");
const { stdin: input, stdout: output } = require('node:process')


// Question_1 
//Ask user's age and check if eligible to vote
// if age >= 18 "Eligible , else "not eligible"

const rl = readline.createInterface({ input , output });
// rl.question("Enter your Age : " , (age) => {
  
//   age = parseInt(age);

//   if( age >= 0  && age <=110){
//      if( age >= 18 ){
//       console.log("Eligible to vote");
//      }
//      else{
//       console.log("Not Eligible To Vote");
//      }
//   }else{
//     console.log("Invalid age ");
//   }
  
//   rl.close();
// })


// Question_2
// Print multiplication table of user input num  Use loop to print   table 1-10 ;

// rl.question("Enter a number:", (num) => {
//   num = parseInt(num);
//   for (let i = 1; i < 11; i++) {
//     const product = num * i;
//     console.log(` ${num} X ${i} = ${product} `)
//   }
//   rl.close()
// })

//Question_3
//Count how many numbers between num1 and num2 are greater then num3  loop and count conditionally  also store those numbers in array and print  numbers and total number of numbers which is greater than num3?

// function ask(input){
//   return new Promise( resolve => rl.question(input, resolve))
// }

// (async () => {
//   let num1 = Number(await ask("Enter num1: "));
//   let num2 = Number(await ask("Enter num2: "));
//   let num3 = Number(await ask("Enter num3: "));

//   let count = 0
//   let numbers = []
//   for (let i = num1; i < num2 +1; i++) {
//      if( i > num3 ){
//       count = count +1;
//       numbers.push(i)
//      }else{
//        continue
//      }
//     }
//     console.log(numbers)
//     console.log(` Total number that greater than ${num3} is ${count}`)


//   rl.close();
// })()


//Question_4 
//Ask user for passward and  print access status Hardcoded correct password . Compare with user input

// rl.question( "Enter password : ", (password) => {
     
//   const Original_pass = "himanshu";

//   if( Original_pass == password){
//     console.log("Access Granted")
//   }else{
//     console.log("Access Denied")
//   }

//   rl.close()
// })

//Question_5
// Allow only 3 attempts to enter correct password
//If user gets it right early, stop. If not → “Account locked”
// function ask(input){
//   return new Promise(resolve => rl.question(input, resolve))
// }

// (async function(){

//    let password = "himanshu";
//     let count = 1;
//     let input = ""
//    while(password != input){
     
//       input = await ask("Enter Valid password : ");
//       count = count + 1;

//       if(password == input ){
//         console.log("Access Granted ");
//         break;
//       }else if(count < 4){
//         console.log("Try Again")
//       }else{
//         console.log("Access Denied")
//         break;
//       }
//     }
//    rl.close();
// })()


//Question_6
//Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".

// function ask(input){
//   return new Promise(resolve =>  rl.question( input, resolve))
// };
// ( async function(){
//    let input="";
//    let count = 0;
//    while( input != "stop"){
//     input = await ask("Enter  yes / no/ stop/...etc :");
//     if( input == "yes"){
//       count = count + 1;
//     }else if( input == "stop"){
//       console.log(count);
//       break;
//     }
//     else{
//       continue;
//     }
//    }

//    rl.close();
// })()


//Question_7
//Print numbers divisible by num from 1 to num*10
// Use modulo % and loop.

// rl.question("Enter num : ",(num)=>{
    
//   let numbers = [];
//   for (let i = num; i < ( num*10 +1 ); i++) {
//      if( i % num == 0 ){
//        numbers.push(i);
//      }else{
//       continue;
//      }
//   }
//   console.log(numbers,numbers.length);
//   rl.close();
// })

//Question_8
//Sum of all odd numbers from num1 to num2
// Add only odd numbers. Print final sum.

// function ask(input){
//   return new Promise( resolve => rl.question( input , resolve))
// };
// ( async function(){
//      let num1 = Number(await ask("Enter num1: "));
//      let num2 = Number(await ask("Enter num2: "));
//      let sum = 0;
//      let numbers = []

//      for (let i = num1; i < num2 + 1; i++) {
//        if( i % 2 != 0 ){
//             sum = sum + i;
//             numbers.push(i);
//        }else{
//           continue;
//        }
//      }
//      console.log(numbers ,numbers.length ,sum)
//    rl.close()
// })()


//Question_9
//Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

// function ask(input){
//   return new Promise(resolve => rl.question( input , resolve))
// };
// ( async function(){
   
//   let input ;
//   while( input % 2 != 0 ){

//     input = Number( await ask("Enter a number :"))
//     if( input%2 == 0 ){
//       console.log("number is enen");
//        break;
//     }else{
//       continue;
//     }
//   }
//   rl.close();
// })()


//Question_10
//Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

// function ask(input){
//   return new Promise( resolve => rl.question( input , resolve))
// };
// (async function(){
   
//   let num1 = Number( await ask("Enter value For num1: "))
//   let num2 = Number( await ask("Enter value For num2 :"))
//   let count = 0;
//   let numbers = []
  
//   if(num2-num1 >10){
//     for (let i = num1; i < num2 && numbers.length < 3; i++) {
//     if( i % 2 != 0 ){
//       count++;
//       numbers.push(i);
//     }
//   }
//   console.log(numbers, "First Three Odd numbers")
//   }else{
//     console.log("Difference between num1 & num2 should be greater than 10")
//     return;
//   }
//   rl.close()
// })()


//Question_11
// ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”

// function ask(input){
//   return new Promise( resolve => rl.question( input , resolve))
// };
// (async function(){
//    let Balance = 1000;
//    let amount=0 ;
//    let count = 0
   
//    while(Balance >0 && count <3){
//       amount = Number( await ask("Enter Amount:₹"))

//       if( amount <= Balance){
//         Balance = Balance - amount ;
//         count++
//         console.log(Balance)
//       }else{
//         console.log("Invalid Amount");
        
//       }
//    }

//    console.log("Widrawal limit expired")
//    console.log(`Balance left = ₹${Balance}`)
//    rl.close();
// })()