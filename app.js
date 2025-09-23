

// Q1// Use map() to double each number in the array: [1, 2, 3, 4, 5]
// let arr = [1, 2, 3, 4, 5];
// let newarr = arr.map(val => val * 2)
// console.log(newarr);


// Q2Use map() to convert an array of strings to uppercase: ["apple", "banana",
// // "cherry"].
//  let friutes = ["apple", "banana", "cherry"];
// let newarr =  friutes.map(val => val.toUpperCase())
// // console.log(newarr);



// Q3Use map() to extract the names from an array of objects:
// [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}].

// let users =  [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}];
// let newarr = users.map(user => user.name);
// console.log(newarr);

// Q4 Use map() to return the length of each word in the array: ["dog", "elephant","tiger"].


// let animal = ["dog", "elephant","tiger"];
// let aniArr = animal.map(ani => ani.length);
// console.log(aniArr);


// Q5
// Use map() to add a suffix -done to each task in an array: ["task1", "task2",
// "task3"].


// let task = ["task1", "task2", "task3"]
// let tassArr = task.map(ta => ta + "done");
// console.log(tassArr);

// Q6

// Use map() to square each number in an array: [2, 4, 6, 8].

// let sq = [2, 4, 6, 8];
// let sqArr = sq.map(val => val *val);
// console.log(sqArr);


// Q7

// Use map() to convert an array of prices to strings with a $ sign.

// let prices = [100,200,300,400,500]
// let pricesArr = prices.map(val => val + "$");
// console.log(pricesArr);


//Q8 Use map() to format an array of dates into readable strings.

 // ya phir system ke locale ke hisaab se format hoga
// let userDate = ["9/22/2025"]  
// let dateArr = userDate.map(date => new Date(date).toDateString());
// console.log(dateArr);


// Q9
// Use map() to create an array of booleans indicating if each number is even.
// let numbers = [1, 2, 3, 4, 5,6,7,8,9,10];
// let numArr = numbers.map(val => val%2 === 0)
// console.log(numArr);


// Q10
// 10. Use map() to append the index to each string in an array.

// let fruites = ["apple", "banana", "cherry"];
// let fruArr = fruites.map((fru,index) => fru + index);
// console.log(fruArr);


// Q11

// Use filter() to keep only the even numbers: [1, 2, 3, 4, 5, 6].
// let eve = [1, 2, 3, 4, 5, 6];
// let eveArr = eve.filter(val => val%2 === 0);
// console.log(eveArr);

// // Q12
// 12. Use filter() to remove all negative numbers from an array: [-3, 4, -1, 7, -5].
// let nums = [-3, 4, -1, 7, -5];
// let numsArr = nums.filter(val => val > 0 );
// console.log(numsArr);


// Q13

// Use filter() to get names longer than 4 characters: ["Joe", "Elizabeth",
// "Tom", "Anna"].
// let userNames = ["Joe", "Elizabeth","Tom", "Anna"];
// let userArr = userNames.filter(n => n.length ===  4);
// console.log(userArr);


// Q14Use filter() to find all users who are active:
// [{name: "Alice", active: true}, {name: "Bob", active: false}].


// let users = [{name: "Alice", active: true}, {name: "Bob", active: false}];
// let userArr = users.filter(user => user.active);
// console.log(userArr);



// Q15

// Use filter() to get all words starting with the letter "a".
// let words = ["apple", "banana", "avocado", "cherry", "apricot", "mango"]
// let worArr = words.filter(fru => fru.charAt(0) === "a")
// console.log(worArr);


// Q16
// Use filter() to keep only numbers greater than 10

let numbers = [5, 12, 3, 20, 15, 11]
let numArr= numbers.filter(val => val > 10);
console.log(numArr);