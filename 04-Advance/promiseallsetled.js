 //Return all promises then give the status of each promises
 const p1 = new Promise((resolve,reject) => {
    setTimeout(resolve('Promise 1 resolved'), 2000);
});
const p2 = Promise.resolve('Promise 2 resolved');
const p3 = 123456;
const p4 = Promise.reject('promise 3 Rejected');
const promises = [p1,p2,p3,p4];
//promise.allsetled() It Returns the Status of all promises
Promise.allSettled(promises).then((responses)=>{
    console.log('Responses:',responses)
}).catch((error)=>{
    console.error('ERROR:',error)
})