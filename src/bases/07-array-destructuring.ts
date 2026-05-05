const characterNames = ['Goku', 'Vegeta', 'Trunks']

const [ , vegeta ] = characterNames
const [, , trunks ] = characterNames

console.log( { vegeta, trunks })

const returnsArrayFn = () => {
    return ['ABC', 123] as const
}

const [letters, numbers] = returnsArrayFn()

console.log({letters, numbers})


//Exercise

const useState = (value: string) => {
    return [value, (newValue: string) => { console.log(newValue)} ] as const
}

const [ name, setName] = useState('Goku')
console.log(name)
setName('Vegeta')
