interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address {
    postalCode: string;
    city: string;
}

const ironman: Person = {
    firstName: 'Tony', 
    lastName: 'Stark', 
    age: 45,
    address: {
        postalCode: '123',
        city: 'NY'
    }
}

const spiderman: Person = {
    firstName: "Peter",
    lastName: "Parker",
    age: 22, 
    address: {
        postalCode: '124', 
        city: 'NY'
    }
}

console.log(ironman, spiderman)