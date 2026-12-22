//Async & Await
// function greetuser() {
//     return new Promise((resolve,reject)=>resolve('Pavithran'))
// }
// const greet1 = greetuser();
// console.log(greet1);
//using async fun
// async function greetuser(){
//     return 'Pavithran'
// }
// const greet = greetuser();
// console.log(greet);
function getuserid(id){
    return new Promise((resolve,reject) => {
        console.log("Got User ID:",id);
        setTimeout(() => {
            resolve(
                {id:'1',user:'Pavithran'}
            )
        }, 1000);
    })
};
function getsubscription(userinfo){
    return new Promise((resolve,reject) => {
        console.log('Got User Subscription:',userinfo);
        setTimeout(() => {
            resolve([{id:1,title:'Hotstar'},
                {id:2,title:'Netflix'},
                {id:3,title:'Prime'}
            ])
        }, 2000);
    })
};
function calculatecost(subscription){
    return new Promise ((resolve,reject) => {
        console.log('Subscriptions:',subscription);
        setTimeout(() => {
            resolve(subscription.length * 100);
        }, 3000);
    })
};
// getuserid(1).then(getsubscription)
// .then(calculatecost)
// .then((cost) => {
//     console.log('My TotalSubscription Cost is:',cost);
// });
async function displaytotalcost(){
    const userinfo = await getuserid(1)
    const subscription = await getsubscription(userinfo)
    const totalcost = await calculatecost(subscription)
    console.log(totalcost)
    console.log('Everything is Fetched!')
}
displaytotalcost()