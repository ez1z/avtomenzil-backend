function userId(user) {
    return new Promise((resolve, reject) => {
        console.log('Fetch started');
        console.log('Fetched user');
        setTimeout(() => {
        }, 1000);
        if(!user) reject('Wrong user');
        resolve({id:1, name:'Ahmet'});
    })
}

function securityCheck(parol){
    return new Promise((resolve, reject) => {
        console.log('Parol received');
        console.log('Parol checked');
        setTimeout(() => {
        }, 800);
        if(parol==12345) resolve('True password');
        else reject('Wrong password! Try again!');
    })
}

function lastCheck(){
    return new Promise((resolve, reject) => {
        resolve('Session sucessfully stopped');
        setTimeout(() => {
        }, 500)
    })
}

async function final() {
    try {
        const user = await userId(1).then(user => console.log(user))
        const parol = await securityCheck(12345).then(parol => console.log(parol))
        const l = await lastCheck().then(l => console.log(l))
    } catch (error) {
        console.log(error);
    }
}

final()