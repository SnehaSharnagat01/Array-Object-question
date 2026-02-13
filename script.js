// 1. Write a function that uses `forEach()` to calculate the total sum of an array.
function sum(arr) {
    let sum = 0
    arr.forEach(element => {
        sum = sum + element
    })
    return sum
}
// console.log(sum([2, 5, 4, 8, 6, 45, 8, 2, 48, 4, 62, 4]))

// 2. Write a function that uses `map()` to return a new array where each number is squared.

function square(arr) {
    return arr.map(elem => elem = elem * elem)
}
// console.log(square([2, 5, 4, 8, 6, 45, 8, 2, 48, 4, 62, 4]))

// 3. Write a function that uses `filter()` to return only numbers greater than 50.

function greaternum(arr) {
    return arr.filter(num => num > 50)
}
// const input = [10, 75, 32, 60, 49, 120, 50, 51]
// console.log(greaternum(input))

// 4. Write a function that checks whether two values are strictly equal using `===`.

function scrictOperator(a, b) {
    return a === b
}
// console.log(scrictOperator(5, 5))      
// console.log(scrictOperator(5, "5"))    

// 5. Write a function that demonstrates array mutability by modifying the original array using `push()`

function mutableArr(arr) {
    arr.push(5)
    return arr
}
// let myArr = [1, 2, 3, 4]
// console.log(mutableArr(myArr))
// console.log(myArr)

// 6. Write a function that removes the last element immutably (without modifying original array).

function removeLast(arr) {
    return arr.slice(0, -1)
}
// let myArr = [1, 2, 3, 4]
// console.log(myArr)
// console.log(removeLast(myArr))

// 7. Write a function that sorts numbers in ascending order using a proper compare function.
function sort(arr) {
    return arr.sort((a, b) => a - b)
}
// console.log(sort([10, 75, 32, 60, 49, 120, 50, 51]))

// 8. Write a function that sorts strings alphabetically.
function sortString(arr) {
    return arr.sort()
}

// console.log(sortString(["Banana", "Apple", "Mango", "Orange"]))

// 9. Write a function that reverses an array without using `reverse()`.

function reverseArray(arr) {
    let result = []

    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i])
    }

    return result
}
// console.log(reverseArray([1, 2, 3, 4, 5]))

// 10. Write a function that merges two arrays using `concat()` and returns the result.
function concatArray(arr1, arr2) {
    return arr1.concat(arr2)
}

// const a = [1, 2, 3]
// const b = [4, 5, 6]
// console.log(concatArray(a, b))

// 11. Write a function that merges two arrays and removes duplicate values.

function removeDuplicate(arr1, arr2) {
    return [...new Set(arr1.concat(arr2))]
}

// const a = [1, 2, 3, 4,5,48,2,6,2]
// const b = [3, 4, 5, 6,7,6,5,48,5]
// console.log(removeDuplicate(a, b))

// 12. Write a function that manually checks whether a value exists in an array (without using `includes()`).

function valueExist(arr, value) {
    for (let elem of arr) {
        if (elem === value) {
            return true
        }
    }
    return false
}
// console.log(valueExist([1,2,3,5,4,8,9,2,65,2,4,5], 9))
// console.log(valueExist([1,2,3,5,4,8,9,2,65,2,4,5], 10))

// 13. Write a function that uses `includes()` to check if an array contains a specific value.

function containsValue(arr, value) {
    return arr.includes(value)
}
// console.log(containsValue([10, 20, 30, 40], 20))
// console.log(containsValue([10, 20, 30, 40], 50))

// 14. Write a function that filters strings starting with "A" using `startsWith()`

function filterStartingWithA(arr) {
    return arr.filter(str => str.startsWith("A"))
}

// console.log(filterStartingWithA(["Ankur", "Bobby", "Aman", "Chotu", "Atul", "Don"]))

// 15. Write a function that uses `find()` to return the first number greater than 100.

function greaterThan(arr) {
    return arr.find(num => num > 100)
}
// console.log(greaterThan([45, 80, 120, 300, 90]))

// 16. Create an object and write a function that returns all its keys using a loop.
// let user = {
//     name: "Sneha",
//     age: 22,
//     city: "Bhopal"
// }

function getKeys(obj) {
    let keys = []
    for (let key in obj) {
        keys.push(key)
    }
    return keys
}
// console.log(getKeys(user))

// 17. Write a function that adds a new property to an object immutably.
// let user = {
//     name: "Sneha",
//     age: 22,
//     city: "Bhopal"
// }

function addProperty(obj, key, value) {
    return {
        ...obj,
        [key]: value
    }
}

// const updatedUser = addProperty(user, "profession", "Engineer")

// console.log(user)
// console.log(updatedUser)

// 18. Write a function that updates a property in an object.
// let user = {
//     name: "Sneha",
//     age: 22,
//     city: "Bhopal"
// }

// function updateProperty(obj, key, value) {
//     obj[key] = value
//     return obj
// }
// console.log(updateProperty(user,"city","balaghat"))

// 19. Write a function that checks whether a specific key exists inside an object.
function keyExist(obj, key) {
  return key in obj
}
//  let user = {
//     name: "Sneha",
//     age: 22,
//     city: "Bhopal"
// }

// console.log(keyExist(user,"age"))
// console.log(keyExist(user,"DOB"))

// 20. Write a function that converts an object into an array of key-value pairs.

let user = {
  name: "Sneha",
  age: 22,
  city: "Bhopal"
};

function objectToArray(obj) {
  return Object.entries(obj);
}

console.log(objectToArray(user));










