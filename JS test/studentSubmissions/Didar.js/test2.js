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

userId(1)
        .then(res => console.log(res))
        .then(parol => {
            securityCheck(12345)
                .then(res => console.log(res))
                .catch(err => console.log(err))
        })
        .then(check => {
            lastCheck()
                    .then(res => console.log(res))
        })
        .catch(err => console.log(err))
        .finally(() => console.log('Fetch finished'))