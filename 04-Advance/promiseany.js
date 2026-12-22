//promise.any()
const p1 = Promise.reject(0);
const p2 = new Promise((resolve)=>setTimeout(resolve,200,'quick'));
const p3 = new Promise((resolve)=>setTimeout(resolve,100,'slow'));
const p4 = new Promise((resolve,reject)=>setTimeout(reject,50,'reject'));
const response = [p1,p2,p3,p4];
Promise.any(response).then((msg)=>
console.log(msg)).catch((error)=>
console.error('ERROR:',error));
//It will be return the first fulfilled Responses