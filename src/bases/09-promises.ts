const myPromise = new Promise<number>( (resolve, reject) => {
    setTimeout(() => {
        resolve(100)
        //reject('Rejected')
    }, 2000);
})

myPromise
.then( (param) => {
    console.log({param, msg: 'resolved'})
})
.catch( (reason) => {
    console.warn(reason)
})
.finally( () => {
    console.log('Finally')
})

