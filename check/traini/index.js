// 🔹 Easy → Medium (Logic + Basics)


// Reverse a string without using reverse()

// Check if a string is a palindrome

// Find the first non-repeating character

// Count frequency of elements in an array

// Find max & min in an array without Math.max

// Remove duplicates from an array

// Find second largest number

// Check if two strings are anagrams

// Reverse words in a sentence

// Find sum of digits of a number

// 1. Reverse a string without using reverse()

// function reverseString(str){

// // return str.split("").reverse().join("")
// // let ans=""
// // for(let i=str.length-1;i>=0;i--){
// //    ans+=str[i]
// // }
// // return ans

// }

// console.log(reverseString("hello"))

// 2.// Check if a string is a palindrome

// function checkPalindrome(str){

//     // const arr=(str)=>str.split("").reverse().join("")

//     // return str === arr(str)

// //     let left = 0;
// //   let right = str.length - 1;

// //   while (left < right) {
// //     if (str[left] !== str[right]) return false;
// //     left++;
// //     right--;
// //   }
// //   return true;
// }

// console.log(checkPalindrome("madam"))

// 3.// Find the first non-repeating character

// function nonRepeatingChar(str){

//     let arr={};

//     for(let i of str){
//         arr[i]=(arr[i] || 0)+1
//     }

//     for(let i=0;i<str.length;i++){
//         if(arr[str[i]]==1){
//             return str[i]
//         }
//     }
// }

// console.log(nonRepeatingChar("jhgujgbuyg")

// 4️⃣ Count Frequency of Array Elements

// function countFrequency(arr) {
//   const freq = {};

//   for (let num of arr) {
//     freq[num] = (freq[num] || 0) + 1;
//   }
//   return freq;
// }

// countFrequency([1,2,2,3,3,3]);
// // {1:1, 2:2, 3:3}

// 5.// Find max & min in an array without Math.max

// function findMaxMin(arr) {
//   let min = Infinity;
//   let max = -Infinity;
//   for (let i of arr) {
//     if (min > i) {
//       min = i;
//     }
//     if (max < i) {
//       max = i;
//     }
//   }
//   return [max, min];
// }
// console.log(findMaxMin([8, 9, 7, 56, 8, 25, 84, 5, 2]));
// //Time = o(n); space=o(1)



//6// Remove duplicates from an array

// function removeDuplicates(arr){

//   // let ans=arr.filter((num,i,arr1)=>arr1.indexOf(num)==i)

//   // return ans

//   // let res=arr.reduce((acc,curr)=>{

//   //   if(!acc.includes(curr)){
//   //     acc.push(curr)
//   //   }
//   //  return acc
//   // },[])

//   // return res

//   let seen={};
//   let result=[];

//   for(let i=0;i<arr.length;i++){

//     if(!seen[arr[i]]){
//       seen[arr[i]]=true;
//       result.push(arr[i])
//     }
//   }
// return result
// }

// console.log(removeDuplicates([1,2,4,8,5,7,8,4,2,3,8,4,7,8,9,8,2]))

// // Time=o(n2)  , space=o(n) create new Array;


//7.// Find second largest number

// function secondLargestNum(arr){

//   if (arr.length < 2) return null;
//   let first=-Infinity;
//   let second=-Infinity;

//   for(let i=0;i<arr.length;i++){
//     let curr=arr[i];
//     if(curr>first){
//       second=first;
//       first=curr
//     }else if(second<curr && first!==curr){
//         second=curr
//     }

//   }
// return second === -Infinity ? null : second;
// }

// console.log(secondLargestNum([8,7,6,4,2,5,9,1,7,1,8,5,4,2,3,1,7]))

//Time= o(n) ; space =o(1)

//8.// Check if two strings are anagrams

// function anagramStrings(str1,str2){
//    if(str1.length !== str2.length){
//      return false
//    }

// let char={};
// for(let i of str1){
//   char[i]=(char[i] || 0) + 1;
//  }

//  for(let j of str2){
//    if(!char[j]){
//     return false
//    }
   
//    char[j]--
//    console.log(char);
   
//  }
//  return true;
// }

// console.log(anagramStrings("silent","listen"))

// //time =o (n); space=o(n);



//9.// Reverse words in a sentence



// function reverseWords(str){
// str=str.trim().split(" ");
// let res=""
//   for(let i=str.length-1;i>=0;i--){
//     res += str[i] + " "
//   }
//   return res   //time=o(n2), space=o(n)

  //  return str.trim().split(" ").reverse().join(" "); //time=o(n) ,space=o(n)



  // const words = str.trim().split(" ");
  // let res = [];

  // for (let i = words.length - 1; i >= 0; i--) {
  //   res.push(words[i]);
  // }

  // return res.join(" "); //time=o(n) ,space=o(n)

// }
// console.log(reverseWords("The javascript is a syncronous code"))


// 10.// Find sum of digits of a number

// function findSumOfDigits(num){

// return num.reduce((acc,curr)=>acc+curr,0)

// }

// console.log(findSumOfDigits([8,9,5,5,7,6,4,1,2,3,7]))


// function findSumOfDigits(num) {
//   let sum = 0;

//   while (num > 0) {
//     sum += num % 10;
//     num = Math.floor(num / 10);
//   }
//   return sum;
// }

// console.log(findSumOfDigits(89557641237));



// 🔹 Medium (Most Asked in Placements)

// Implement debounce

// Implement throttle

// Flatten a nested array

// [1,[2,[3,4]],5]


// Deep clone an object

// Implement Promise.all

// Polyfill for map()

// Polyfill for filter()

// Convert array to object by key

// Group objects by property

// Find longest word in a sentence


// 11. Implement debounce

// function debounce(fn,delay){
// let timer;
// return function (...args){
//   clearTimeout(timer);
//   timer=setTimeout(()=>{
//     fn.apply(this,args)
//   },delay)
// }
// }
// function searchQuery(query){
// console.log(query)
// }
// let debounced=debounce(searchQuery,500);

// debounced("j")
// debounced("java")
// debounced("javasc")
// debounced("javascri")
// debounced("javascript")

// Time = o(1) ; // Space = o(1);


// 12. Implement throttle



// function throttle(fn,limit){

//   let inThrottle=false;

//   return function (...args){
//     if(!inThrottle){
//       fn.apply(this,args);
//       inThrottle=true;
//       setTimeout(()=>(inThrottle=false),limit)
//     }
//   }

// }

// function scrollEvent(e) {
//   console.log("Scrolling...", e.target.scrollTop);
// }

// const scrollFn=throttle(scrollEvent,500)

// document.getElementById("scroll").addEventListener("scroll",scrollFn)

// import { useEffect } from "react";

// function ScrollComponent() {

//   const handleScroll = (e) => {
//     console.log("Scroll Top:", e.target.scrollTop);
//   };

//   return (
//     <div
//       onScroll={handleScroll}
//       style={{
//         height: "200px",
//         overflowY: "auto",
//         border: "1px solid black"
//       }}
//     >
//       <div style={{ height: "1000px" }}>
//         Scroll inside this box
//       </div>
//     </div>
//   );
// }

// export default ScrollComponent;

// 13. Flatten a nested array

// [1,[2,[3,4]],5]

// function flattenArray(arr){

// // return arr.flat(Infinity)

// let result=[]

// for(let i=0;i<arr.length;i++){
//   if(Array.isArray(arr[i])){
//         result.push(...flattenArray(arr[i]))
//   }
//   else{
    
//    result.push(arr[i])
//   }
// }
// return result
// }

// console.log(flattenArray([1,[2,[3,4]],5]))


//14. Deep clone an object

// function deepClone(user){

//   if(user == null || typeof user !== "object" ){
//        return user
//   }
//   let clone = Array.isArray(user) ? [] : {};
//   for(let key in user){
//    clone[key] = deepClone(user[key])
// }
// return clone
// }
// const user = {
//   name: "Durga",
//   skills: {
//     frontend: "React",
//     backend: "Node"
//   }
// };

// console.log(deepClone(user))
// const clonedUser = deepClone(user);

// clonedUser.skills.frontend = "Angular";

// console.log(user.skills.frontend);     // React
// console.log(clonedUser.skills.frontend); // Angular

// 🔹 Shallow Copy

// A shallow copy copies only the top-level values.
// If the object has nested objects, both original and copy share the same reference

// const original = {
//   name: "JS",
//   skills: {
//     frontend: "React"
//   }
// };

// const shallowCopy = { ...original };

// shallowCopy.skills.frontend = "Vue";

// console.log(original.skills.frontend); // ❌ "Vue"
// 👉 Problem: Changing the copy also changes the original.


// A deep copy creates a completely new object, including all nested levels.

// Example
// const original = {
//   name: "JS",
//   skills: {
//     frontend: "React"
//   }
// };
// const deepCopy = JSON.parse(JSON.stringify(original));
// deepCopy.skills.frontend = "Vue";

// console.log(original.skills.frontend); // ✅ "React"
// console.log(deepCopy.skills.frontend); // ✅ "React"
// // ✔ No shared reference
// // ✔ Safe for nested objects


//15. Implement Promise.all


// const pro1 = Promise.resolve(10);

// const pro2 = new Promise((resolve,reject) =>
//   setTimeout(() => reject(20), 1000)
// );

// const pro3 = Promise.resolve(30);

// Promise.all([pro1,pro2,pro3]).then((res)=>console.log(res)).catch((err)=>console.log(err,"error"))



// function myPromiseAll(promises) {
//   return new Promise((resolve, reject) => {
//     let result = [];
//     let completed = 0;

//     if (promises.length === 0) {
//       resolve([]);
//     }

//     promises.forEach((promise, index) => {
//       Promise.resolve(promise)
//         .then((value) => {
//           result[index] = value;
//           completed++;

//           if (completed === promises.length) {
//             resolve(result);
//           }
//         })
//         .catch((error) => {
//           reject(error);
//         });
//     });
//   });
// }

// const pro1 = Promise.resolve(10);

// const pro2 = new Promise((resolve,reject) =>
//   setTimeout(() => resolve("second-20"), 1000)
// );

// const pro3 = Promise.resolve(30);

// myPromiseAll([pro1, pro2, pro3])
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));


// 🔹 1️⃣ What is a Promise in JavaScript?
// 📌 Definition (Interview Answer)

// A Promise is an object that represents the eventual completion or failure of an asynchronous operation.



// ❓ Why Promise was introduced?

// Before promises, JS used callbacks → caused callback hell 😵‍💫

// login(user, () => {
//   fetchProfile(() => {
//     fetchOrders(() => {
//       fetchPayments(() => {
//         // nightmare 😭
//       });
//     });
//   });
// });

// ✅ Promise solves:

// ✔ Callback hell
// ✔ Better error handling
// ✔ Chaining async tasks
// ✔ Cleaner async code

// 🔹 2️⃣ Promise States

// A promise can be in one of three states:

// State	Meaning
// pending	Initial state
// fulfilled	Operation successful
// rejected	Operation failed


// 🔹 3️⃣ Creating a Promise (Core Syntax)
// const myPromise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve("Data received");
//   } else {
//     reject("Something went wrong");
//   }
// });


// 🔹 4️⃣ Consuming a Promise
// myPromise
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err))
//   .finally(() => console.log("Done"));


// 🔹 5️⃣ Why We Use Promises (Real Projects)
// Frontend (React, JS)

// ✔ API calls
// ✔ File uploads
// ✔ Authentication
// ✔ Fetching data

// Backend (Node.js)

// ✔ DB queries
// ✔ Sending emails
// ✔ Payment gateways
// ✔ API chaining



// 🔹 6️⃣ Promise in Frontend (JavaScript)
// API Call Example
// fetch("https://api.example.com/users")
//   .then((res) => res.json())
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));



// 🔹 7️⃣ Promise in React (Real Usage)
// Example: Fetch data in React
// useEffect(() => {
//   fetch("/api/notes")
//     .then((res) => res.json())
//     .then((data) => setNotes(data))
//     .catch((err) => console.error(err));
// }, []);

// 🔹 8️⃣ Promise in Backend (Node.js / Express)
// app.get("/users", (req, res) => {
//   User.find()
//     .then((users) => res.json(users))
//     .catch((err) => res.status(500).json(err));
// });

// 🔹 9️⃣ Promise with Async / Await (Modern Way)
// async function getData() {
//   try {
//     const res = await fetch("/api/data");
//     const data = await res.json();
//     console.log(data);
//   } catch (err) {
//     console.log(err);
//   }
// }


// 📌 Async/await is just syntactic sugar over promises


// 🔹 🔥 ALL PROMISE METHODS (MOST IMPORTANT)
// 1️⃣ Promise.resolve()
// Promise.resolve("Success").then(console.log);


// ✔ Returns a resolved promise

// 2️⃣ Promise.reject()
// Promise.reject("Error").catch(console.log);


// ✔ Returns a rejected promise



// 3️⃣ Promise.all() ⭐⭐⭐

// Waits for all promises to resolve

// Promise.all([p1, p2, p3])
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));


// ❌ Fails if any promise fails


// 4️⃣ Promise.allSettled()

// Waits for all promises, success or failure

// Promise.allSettled([p1, p2])
//   .then((res) => console.log(res));


// Output:

// [
//   { status: "fulfilled", value: 10 },
//   { status: "rejected", reason: "Error" }
// ]



// 5️⃣ Promise.race()

// Returns the first settled promise

// Promise.race([p1, p2]).then(console.log);


// ✔ Used in timeout handling


// 6️⃣ Promise.any()

// Returns first fulfilled promise

// Promise.any([p1, p2])
//   .then(console.log)
//   .catch(console.log);


// ❌ Fails only if all fail

// 7️⃣ .then()
// promise.then(data => console.log(data));


// ✔ Used for success handling


// 8️⃣ .catch()
// promise.catch(err => console.log(err));


// ✔ Error handling


// 9️⃣ .finally()
// promise.finally(() => console.log("Cleanup"));


// ✔ Executes always


// 🔹 10️⃣ Real Website / App Examples
// 🔐 Login Flow
// loginUser()
//   .then(getProfile)
//   .then(getDashboard)
//   .catch(showError);


// 🛒 E-commerce Checkout
// Promise.all([
//   createOrder(),
//   processPayment(),
//   sendEmail()
// ])
// .then(() => successPage())
// .catch(() => failurePage());


// ⏱ Timeout API
// Promise.race([
//   fetch("/api/data"),
//   new Promise((_, reject) =>
//     setTimeout(() => reject("Timeout"), 3000)
//   )
// ]);



// 🔹 11️⃣ Common Interview Questions
// ❓ Promise vs Callback
// Callback	Promise
// Callback hell	Clean chaining
// Poor error handling	Centralized errors
// Hard to read	Readable
// ❓ Promise vs Async/Await

// Async/await is built on promises but easier to read.

// 🔹 12️⃣ One-Line Placement Answer 🚀

// Promises handle asynchronous operations in JavaScript, improving readability, error handling, and chaining, and are widely used in frontend and backend applications for API calls and async workflows.

// If you want next 👇
// ✔ Promise chaining interview questions
// ✔ Async/Await deep dive
// ✔ Promise polyfills
// ✔ JS event loop + promise queue

// Just say NEXT 🔥

// Polyfill for map()

// Array.prototype.myMap = function (callback) {
//   let result = [];

//   for (let i = 0; i < this.length; i++) {
//     result.push(callback(this[i], i, this));
//   }
//   return result;
// };


// Polyfill for filter()

// Array.prototype.myFilter = function(callback){
//   let result = [];

//   for (let i = 0; i < this.length; i++) {
//     if (callback(this[i], i, this)) {
//       result.push(this[i]);
//     }
//   }
//   return result;
// };

// Convert Array to Object by Key

// const users = [
//   { id: 1, name: "A" },
//   { id: 2, name: "B" }
// ];

// const result = users.reduce((acc, curr) => {
//   acc[curr.id] = curr.name;
//   return acc;
// }, {});

// console.log(result);

// Group Objects by Property

// const people = [
//   { name: "A", age: 20 },
//   { name: "B", age: 20 },
//   { name: "C", age: 21 }
// ];

// function groupBy(arr, key) {
//   return arr.reduce((acc, curr) => {
//     acc[curr[key]] = acc[curr[key]] || [];
//     acc[curr[key]].push(curr);
//     return acc;
//   }, {});
// }

// console.log(groupBy(people, "age"));


// Find Longest Word in Sentence


// function longestWord(sentence) {
//   let words = sentence.split(" ");
//   let longest = "";

//   for (let word of words) {
//     if (word.length > longest.length) {
//       longest = word;
//     }
//   }
//   return longest;
// }

// console.log(longestWord("JavaScript is very powerful language"));
