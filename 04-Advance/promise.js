// 
// let head = document.getElementById("one");
// head.innerHTML = 3;
//We use the promises to make it Easy
//promise pending:Default state after the promise created,fullfilled then Error
const orderingcoffee = new Promise((resolve,reject) => {
    const machineworks = true;
    setTimeout(() => {
    if(machineworks){
        resolve('Coffee is ready');
    } else {
        reject('Sorry, Failed to make coffee');
    }
},3000);
});
console.log("Ordering Coffee");
orderingcoffee
.then((message) => {
    console.log(message);
    return new Promise((resolve,reject) => {
                resolve('The Bill Amount is 100');
        });
})
.then((billMessage) => {
    console.log(billMessage);
})
.catch((error) => {
    console.error(error);
})
.finally((msg)=>{
    console.log("Thank you for your patience");
})