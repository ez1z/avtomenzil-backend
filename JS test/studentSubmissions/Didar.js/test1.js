function userId(user, callback) {
    console.log('Fetch started');
    setTimeout(() => {
        console.log('Fetched user');
        callback(null, {id:1, name:'Ahmet'});
    }, 1000);
}

function securityCheck(parol, callback){
    console.log('Parol received');
    setTimeout(() => {
        console.log('Parol checked');
        if(parol==12345) callback(null, 'True password');
        else callback('Wrong password! Try again!', 0);
    }, 800);
}

function lastCheck(callback){
    setTimeout(() => {
        console.log('Session sucessfully finished');
        callback(null);
    }, 500);
}

userId(1, (err, user) => {
    if(err) return console.log(err)
    else console.log(user);
        securityCheck(12345, (err, parol) => {
            if(err) return console.log(err);
                else console.log(parol);
                
                lastCheck((err, l) => {
                    if(err) return console.log(err);
                })
        })
})