
// 1.Write a function flattenArray(arr) that takes a nested array and returns a single-level flattened array.
//Input: [1, [2, [3, 4], 5], 6]
// Output: [1, 2, 3, 4, 5, 6]

// function flattenArray(arr){

// // 1.  spread operator;
// // let ans=arr.flat(Infinity);
// // return ans;
// // 2. using recursion
//     console.log(arr.length);
// let result=[];
// for(let i=0;i<arr.length;i++){

//     if(Array.isArray(arr[i])){
//         result=result.concat(flattenArray(arr[i]));
//     }
//     else{

//         result.push(arr[i]);
//     }
// }
//     return result;

// }

// let input=[1, [2, [3, 4], 5], 6];
// console.log(flattenArray(input));

// function flattenArrayIterative(arr) {
//   let stack = [...arr]; // copy initial array
//   let result = [];

//   while (stack.length > 0) {
//     const next = stack.pop();
//     if (Array.isArray(next)) {
//       stack.push(...next);
//     } else {
//       result.push(next);
//     }
//   }

//   return result.reverse(); // reverse because stack reverses order
// }

// let input = [1, [2, [3, 4], 5], 6];
// console.log(flattenArrayIterative(input));


// 2.mergeSort
// Write a function mergeSort(arr) that implements the merge sort algorithm to sort an array of numbers in ascending order.
// Input: [5, 3, 8, 4, 2]
// Output: [2, 3, 4, 5, 8]


// function mergeSort(arr) {
//   if (arr.length <= 1) return arr;

//   const mid = Math.floor(arr.length / 2);

//   const left = mergeSort(arr.slice(0, mid))
//   const right = mergeSort(arr.slice(mid));   
//   return merge(left, right);
// }

// function merge(left, right) {

//   const result = [];
//   while (left.length && right.length) {   
//     if (left[0] < right[0]) result.push(left.shift());
//     else result.push(right.shift());
//   }
//   return result.concat(left, right);
// }

// console.log(mergeSort([5, 3, 8, 4, 2]));




// Write a function charFrequency(str) that returns an object showing the frequency of each character in the given string.

// /Input: "success"
// Output: { s: 3, u: 1, c: 2, e: 1 }

// function charFrequency(str) {   

//     let ans={};
// for(let i of str){
//     if(ans[i]){
//         ans[i] +=1;        
//     }else{
//         ans[i]=1;       
//     }
// }
// return ans

// }
// let res=new Map();
// for(let i of str){
//     res.set(i,(res.get(i)||0)+1)
// }
// console.log(res);
// return res

// }

// console.log(charFrequency("success"));


// const charFrequency = (str) => 
//   str.split('').reduce((acc, ch) => {
//     acc[ch] = (acc[ch] || 0) + 1;
//     return acc;
//   }, {});

// console.log(charFrequency("success"));

// 🔁 3. Group Anagrams

// Question:
// Given an array of strings, group all anagrams together.

// Example:

// Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
// Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]


// function groupAnagrams(arr){

// let map=new Map();

// for(let i of arr){

//     let newWord=i.split("").sort().join("")
//     console.log(newWord);
//     if(!map.has(newWord)){
//         map.set(newWord,[])
//     }
//      map.get(newWord).push(i);
    
// }
// return Array.from(map.values());

// }

// const input=["eat", "tea", "tan", "ate", "nat", "bat"]
// console.log(groupAnagrams(input));


// 🧠 4. Debounce Function (Real-world question)

// Question:
// Implement a debounce function that delays invoking a function until after a specified wait time has elapsed since the last time it was called.

// Example:

// const log = () => console.log("Typing stopped");
// const debouncedLog = debounce(log, 1000);
// debouncedLog();
// debouncedLog();
// debouncedLog();
// Only logs once, 1 second after last call



// function debounce(func, wait) {
//     let timeout;
//     return function(...args) {
//         clearTimeout(timeout);
//         timeout=setTimeout(()=>{
//             func.apply(this,args)

//         },wait)

//     }
// }

// const log = () => console.log("Typing stopped");
// const debouncedLog = debounce(log, 1000);

// debouncedLog();



// 💻 5. Promise.all Polyfill

// Question:
// Implement your own version of Promise.all(promises) that resolves when all promises resolve, or rejects when any promise rejects.

// Example:

// const p1 = Promise.resolve(10);
// const p2 = Promise.resolve(20);
// const p3 = Promise.resolve(30);

// myPromiseAll([p1, p2, p3])
//   .then(console.log)  // [10, 20, 30]
//   .catch(console.error);


// function myPromiseAll(promises) {

//     return new Promise((resolve,reject)=>{
//         let results=[];
//         let completedPromises=0;

//         promises.forEach((promise,index)=>{
//             promise.then((value)=>{
//                 results[index]=value;
//                 completedPromises++;    
                
//                 if(completedPromises===promises.length){
//           resolve(results);   
//            }
//     })
//     .catch((error)=>{
//         reject(error);
//     });
// });

//     })
// }

// const p1 = Promise.resolve(10);
// const p2 = Promise.resolve(20);
// const p3 = Promise.resolve(30);

// myPromiseAll([p1,p2,p3]).then(console.log).catch(console.error);

// function myPromiseRace(promises) {

// return new Promise((resolve,reject)=>{
//     promises.forEach((promise)=>{
//         promise.then((value)=>{
//             resolve(value);
//         }).catch((error)=>{
//             reject(error);
//         }); 
//     })
// })
// }

// const p1 = new Promise((resolve) => setTimeout(resolve, 1000, "One"));
// const p2 = new Promise((resolve) => setTimeout(resolve, 500, "Two"));
// const p3 = new Promise((_, reject) => setTimeout(reject, 700, "Error"));

// myPromiseRace([p1, p2, p3])
//   .then(console.log)  // 👉 "Two"
//   .catch(console.error);


// function myPromiseAny(promises) {
//     return new Promise((resolve,reject)=>{
//         let errors=[];
//         let rejectedCount=0;    
//         promises.forEach((promise,index)=>{
//             promise.then((value)=>{
//                 resolve(value);     
//             }).catch((error)=>{
//                 errors[index]=error;
//                 rejectedCount++;        
//                 if(rejectedCount===promises.length){
//                     reject(errors);
//                 }   
//             });
//         })
//     })
// }


// const p1 = Promise.reject("❌ Fail 1");
// const p2 = Promise.reject("❌ Fail 2");
// const p3 = Promise.resolve("✅ Success 3");

// myPromiseAny([p1, p2, p3])
//   .then(console.log)   // 👉 "✅ Success 3"
//   .catch(console.error);


// const p1 = new Promise((resolve) => setTimeout(resolve, 1000, "One"));
// const p2 = new Promise((resolve) => setTimeout(resolve, 500, "Two"));
// const p3 = new Promise((_, reject) => setTimeout(reject, 700, "Error"));

// Promise.race([p1, p2, p3])
//   .then(console.log)  // 👉 "Two"
//   .catch(console.error);



// const p1 = Promise.reject("❌ Fail 1");
// const p2 = Promise.reject("❌ Fail 2");
// const p3 = Promise.resolve("✅ Success 3");

// Promise.any([p1, p2, p3])
//   .then(console.log)   // 👉 "✅ Success 3"
//   .catch(console.error);


// async function runSequentially(tasks) {
//   const results = [];
//   for (const task of tasks) {
//     const result = await task();
//     results.push(result);
//   }
//   return results;
// }


// function runSequentially(tasks) {
//     const results = [];
//     return tasks.reduce((promiseChain, currentTask) => {
//         return promiseChain.then(() => 
//             currentTask().then((result) => {    
//                 results.push(result);
//             })
//         );
//     }, Promise.resolve()).then(() => results);
// }                   

// const task1 = () => Promise.resolve("Task 1 done");
// const task2 = () => Promise.resolve("Task 2 done");
// const task3 = () => Promise.resolve("Task 3 done");

// runSequentially([task1, task2, task3])
//   .then(console.log); 
// // 👉 ["Task 1 done", "Task 2 done", "Task 3 done"]


// const task1 = () => Promise.resolve("Task 1 done");
// const task2 = () => Promise.resolve("Task 2 done");
// const task3 = () => Promise.resolve("Task 3 done");


// Promise.allSettled([task1(), task2(), task3()])
//   .then(answers => {
//     console.log(answers);
    
//     const results = answers.map(answer => {
//       if (answer.status === 'fulfilled') {
//         return answer.value;
//       } else {
//         throw new Error('One of the tasks failed');
//       }
//   }
// )
// console.log(results);

// });




// ⚙️ 2. Timeout Wrapper

// Question:
// Implement a function promiseWithTimeout(promise, time) that rejects if the given promise doesn’t settle within time milliseconds.

// 🧠 Example:
// const slowPromise = new Promise(res => setTimeout(res, 2000, "✅ Done"));
// promiseWithTimeout(slowPromise, 1000)
//   .then(console.log)
//   .catch(console.error); 
// // 👉 "⏰ Timeout!"




// function promiseWithTimeout(promise, time) {
//     return new Promise((resolve,reject)=>{
//         const timeoutId=setTimeout(()=>{
//             reject("⏰ Timeout!");
//         },time);    
//         promise.then((value)=>{
//             clearTimeout(timeoutId);
//             // console.log(value);
            
//             resolve(value);
//         }).catch((error)=>{
//             clearTimeout(timeoutId);
                     
//             reject(error);
//         });
//     }   )
// }
// function promiseWithTimeout(promise, time) {
//   const timeout = new Promise((_, reject) =>
//     setTimeout(() => reject("⏰ Timeout!"), time)
//   );
//   return Promise.race([promise, timeout]);
// }

// const slowPromise = new Promise(res => setTimeout(res, 2000, "✅ Done"));
// promiseWithTimeout(slowPromise, 1000)
//   .then(console.log)
//   .catch(console.error); 


// const api1 = () => new Promise(res => setTimeout(() => res("Data 1"), 1000));
// const api2 = () => new Promise(res => setTimeout(() => res("Data 2"), 1500));
// const api3 = () => new Promise(res => setTimeout(() => res("Data 3"), 500));


// Promise.all([api1(), api2(), api3()])
//   .then(console.log)
//   .catch(console.error);

// Output: ["Data 1", "Data 2", "Data 3"]


// 🧩 5. Custom Promise.allSettled() Polyfill

// Question:
// Implement your own version of Promise.allSettled()
// ✅ It should always resolve with status/value or reason for each promise



// const promise1= () => new Promise((res) => setTimeout(res, 1000, "Data 1"));
// const promise2= () => new Promise((_, rej) => setTimeout(rej, 1500, "Error in Data 2"));
// const promise3= () => new Promise((res) => setTimeout(res, 500, "Data 3")); 

// Promise.allSettled([promise1(), promise2(), promise3()])
//   .then(console.log)
//   .catch(console.error);



// 🕒 6. Delayed Promise Chain

// Question:
// Write a function delayedLogs() that logs numbers 1 → 5 with 1-second delay between each (using Promises, not setInterval).

// Expected Output:

// 1
// 2
// 3
// 4
// 5


// (each printed after 1s)



// function delayedLogs() {
//     let promise=Promise.resolve();      
//     for(let i=1;i<=5;i++){  
//         promise=promise.then(()=>{
//             return new Promise((resolve)=>{
//                 setTimeout(()=>{    
//                     console.log(i);
//                     resolve();
//                 },1000);
//             }
//             );
//         });
//     }       
// }
// delayedLogs();

// const delayedLogs = async () => {
//     for (let i = 1; i <= 5; i++) {
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         console.log(i);
//     }   
// };

// delayedLogs();

// 🧠 7. Async/Await Challenge

// Question:
// Convert this Promise chain into an async/await function:

// fetchUser()
//   .then(user => fetchPosts(user.id))
//   .then(posts => console.log(posts))
//   .catch(console.error);


// function fetchUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {  
//             resolve({ id: 1, name: "Durga" });
//         }
//         , 1000);
//     }   
//     );
// }


// function fetchPosts(userId) {
//     return new Promise((resolve) => {
//         setTimeout(() => {      
//             resolve([`Post1 of user ${userId}`, `Post2 of user ${userId}`]);        
//         }, 1000);
//     });
// }


// async function fetchUserData() {
//     try {
//         const user = await fetchUser();     
//         const posts = await fetchPosts(user.id);
//         console.log(user);
        
//         console.log(posts);
//     } catch (error) {
//         console.error(error);
//     }       
// }

// fetchUserData();




// ⚡ 8. Promise Pool (Concurrency Limit)

// Question:
// Implement promisePool(tasks, limit) — it should run a maximum of limit promises at a time.
// Start a new one as soon as one finishes.

// Example:
// const tasks = [
//   () => new Promise(res => setTimeout(res, 1000, "Task 1")),
//   () => new Promise(res => setTimeout(res, 500, "Task 2")),
//   () => new Promise(res => setTimeout(res, 300, "Task 3")),
//   () => new Promise(res => setTimeout(res, 800, "Task 4"))
// ];

// promisePool(tasks, 2).then(console.log);
// // Should print results in order but only run 2 at a time



// function promisePool(tasks, limit) {
//     return new Promise((resolve,reject)=>{
//         let i=0;
//         let results=[];
//         let activeCount=0;  
//         function runNext() {
//             if(i===tasks.length && activeCount===0){
//                 resolve(results);
//                 return;
//             }   
//             while(i<tasks.length && activeCount<limit){
//                 const currentIndex=i;
//                 const task=tasks[i];    
//                 i++;
//                 activeCount++;
//                 task().then((result)=>{
//                     results[currentIndex]=result;
//                     activeCount--;
//                     runNext();
//                 }).catch((error)=>{
//                     reject(error);
//                 }
//                 );
//             }       

//         }
//         runNext();
//     });
// }   


// const tasks = [
//   () => new Promise(res => setTimeout(res, 1000, "Task 1")),
//   () => new Promise(res => setTimeout(res, 500, "Task 2")),
//   () => new Promise(res => setTimeout(res, 300, "Task 3")),
//   () => new Promise(res => setTimeout(res, 800, "Task 4"))
// ];

// promisePool(tasks, 2).then(console.log);


// const tasks = [
//   () => new Promise(res => setTimeout(res, 1000, "Task 1")),
//   () => new Promise(res => setTimeout(res, 500, "Task 2")),
//   () => new Promise(res => setTimeout(res, 300, "Task 3")),
//   () => new Promise(res => setTimeout(res, 800, "Task 4"))
// ];


// Promise.allSettled([...tasks.map(task => task() )] ).then(result=> {
    
//     let results=[]
//     let ans=result.filter(res=> {
    
    
//     if(res.status =="fulfilled"){
//         console.log(res.value);
//        results.push(res.value);
//        return res.value
//     }})
//   console.log(results)
//   console.log(ans);
  
// }
  
    
// );


// 🧩 9. Chain Promises Dynamically

// Question:
// Write a function chainPromises(arr) that chains an array of promise-returning functions so that each runs after the previous finishes.

// Example:
// const fn1 = () => Promise.resolve("A");
// const fn2 = () => Promise.resolve("B");
// const fn3 = () => Promise.resolve("C");

// chainPromises([fn1, fn2, fn3])
//   .then(console.log); // 👉 ["A", "B", "C"]




// function chainPromises(promises){

//     let result=[];

//  return new Promise((resolve,reject)=>{
//     promises.forEach((promise,index)=>{
//            promise().then((value)=>{
//             result[index]=value;    
//             if(result.length===promises.length){
//                 resolve(result);
//             }   
         
//     }).catch((error)=>{
//         reject(error);
//     });
//  })

// })
// }

// const fn1 = () => Promise.resolve("A");
// const fn2 = () => Promise.resolve("B");
// const fn3 = () => Promise.resolve("C");

// chainPromises([fn1, fn2, fn3]).then(console.log).catch(console.error)
// //   .then(console.log); // 👉 ["A", "B", "C"]

// // Promise.all([fn1(),fn2(),fn3()]).then(console.log)

// // Promise.allSettled([fn1(),fn2(),fn3()]).then(result =>{

// //    let pro= result.filter((res)=>res.status=="fulfilled").map(ans=> ans.value   )

// //    console.log(pro);
   

// // })


// function cancelablePromise(promise) {
//     let isCanceled = false; 

//     const wrappedPromise = new Promise((resolve, reject) => {
//         promise.then(
//             (value) => {
//                 if (isCanceled) {
//                     reject("❌ Canceled");
//                 }
//                 else {  
//                     resolve(value);
//                 }
//             },
//             (error) => {
//                 if (isCanceled) {
//                     reject("❌ Canceled");
//                 } else {
//                     reject(error);
//                 }
//             }
//         );          
//     });

//     return {
//         promise: wrappedPromise,
//         cancel: () => {
//             isCanceled = true;
//         }
//     };
// }   



// const { promise, cancel } = cancelablePromise(
//   new Promise(res => setTimeout(res, 2000, "✅ Done"))
// );

// setTimeout(cancel, 1000);

// promise
//   .then(console.log)
//   .catch(console.error); // 👉 "❌ Canceled"
































