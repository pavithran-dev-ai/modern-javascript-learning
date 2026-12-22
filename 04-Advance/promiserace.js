//It returns the which response resolves first then return it!
const p1 =new Promise((resolve,reject)=>{
   setTimeout(() => {resolve('one'),100})});
const p2 = new Promise((resolve,reject)=>{
   setTimeout(() => {resolve('Two'),50})});
const p3 = new Promise((resolve,reject)=>
   setTimeout(()=>reject('rejected',300)))
const response = [p1,p2,p3];
Promise.race(response).then((msg)=>
     console.log(msg)
).catch((error) =>{
   console.error("Error",error)
});