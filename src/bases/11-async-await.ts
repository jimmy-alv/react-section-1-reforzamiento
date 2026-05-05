import type { GiphyRandomInterface, Gif } from "../data/giphy.response"

const API_KEY = 'hC5DONldmjNw9XBfXpsTJKRw9rLkb6bu'
const URL = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=r`

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img')
    imgElement.src = url

    document.body.append(imgElement)
}

const getRandomGifUrl = async (): Promise<string> => {
    const response = await fetch(URL)

    const { data }: GiphyRandomInterface = await response.json()
    return data.images.original.url;
}

getRandomGifUrl().then(createImageInsideDOM)