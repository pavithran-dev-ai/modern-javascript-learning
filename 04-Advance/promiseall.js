// 1.promise.all()
// 2.promise.allSettled()
// 3.promise.race()
// 4.promise.any()
// 5.promise.resolve()
// 6.promise.reject()
const p1 = new Promise((resolve,reject) => {
    setTimeout(resolve('Promise 1 resolved'), 2000);
});
const p2 = Promise.resolve('Promise 2 resolved');
const p3 = 123456;
const p4 = Promise.reject('promise 3 Rejected');
//promise.all() Returns the fulfilled value of all the promises in an array if all the promises are resolved, otherwise it returns the error of the first rejected promise.
Promise.all([p1,p2,p3,p4]).then((message) => {
    console.log(message);
}).catch((error) => {
    console.error('ERROR:',error);
});