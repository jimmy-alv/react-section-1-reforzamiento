const API_KEY = 'hC5DONldmjNw9XBfXpsTJKRw9rLkb6bu'
const URL = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`

const apiRequest = fetch(URL)

apiRequest.then( (response) => {
    
})
.catch ( err => {
    console.error(err)
})