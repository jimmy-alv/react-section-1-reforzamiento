function greet(name:string) {
    return `Hello ${name}`
}

const greet2 = (name: string) => `Hello ${name}`

const message = greet('Jimmy')
const message2 = greet2('Jaime')

interface User {
    uid: string;
    username: string;
}

const getUser = () => 
    ({
        uid: 'ABC123', 
        username: 'TheJimmyX'
    })

console.log(message, message2)
console.log(getUser())

const myNumbers: number[] = [1, 2, 3, 4, 5, 6]

// myNumbers.forEach((value) => {
//   console.log(value)
// })

myNumbers.forEach( console.log )

