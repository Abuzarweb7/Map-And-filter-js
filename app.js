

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

let userDate = ["22-9-2025"];
let dateArr = userDate.map((date) =>{
    return new Date(date).toDateString()
});
console.log(dateArr);