//_______________________________CALLBACK HEEEEEEEEEELLLLL___________________________________________
// function getUserId(Id, callback){
//     return new Promise((resolve, reject) => {
//         console.log('user info is alynyar');
//         setTimeout(() => {
//             callback(null,{id: Id, name: "Ahmet"});
//         }, 1000);
//     })
// }
// function getUserPassword(userData, callback){
//     return new Promise((resolve, reject) => {
//         console.log('info alyndy', userData);
//         console.log('proverka passworda');
//         setTimeout(() => {
//             callback(null, '12345');
//         }, 800);
//     })
// }

// getUserId(1, (err, user) => {
//     if(/*false*/!user.id || !user.name) return console.log('name or Id is not found:',err)
//         getUserPassword(user, (err, pass) => {
//             if(!pass) return console.log('password is not found:',err)
//                 let isPasswordCorrect
//                 if(pass === '12345') isPasswordCorrect = true;
//                 else isPasswordCorrect = false;
//             console.log(isPasswordCorrect);
//                setTimeout(() => {
//             if(isPasswordCorrect)
//                 console.log('sessiya ustunlukli tamamlandy');
//             else console.log('passwordy yalnysh yazma esek');
//             }, 500);
//         })
// })
// ________________________________PROMISE CHAIN______________________________________________________
// function getUserId(Id, Uname){
//     return new Promise((resolve, reject) => {
//         console.log('user info is alynyar');
//         setTimeout(() => {
//             if(Id && Uname)resolve({id: Id, name: Uname});
//             else reject('name or Id is not found', null);
//         }, 1000);
//     })
// }
// function getUserPassword(userData){
//     return new Promise((resolve, reject) => {
//         console.log('info alyndy', userData);
//         console.log('proverka passworda');
//         const password = '12345';
//         setTimeout(() => {
//             if(password)resolve(password);
//             else reject('password is not found', null);
//         }, 800);
//     })
// }
// function checkPassword(pass) {
//             if(pass === '12345') console.log(true);
//             else console.log(false);
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             if(pass === '12345') resolve('sessiya ustunlikli saklanyldy');
//             else reject('passwordy yalnysh yazma esek');
//         }, 500);
//     })
// }

// getUserId(1, 'Ahmet')
//                 .then(userData => getUserPassword(userData))
//                 .then(pass => checkPassword(pass))
//                 .then(msg => console.log(msg))
//                 .catch(err => console.log(err))
// _______________________________ASYNC/AWAIT AND TRY/CATCH________________________________________________________
function getUserId(Id, Uname){
    return new Promise((resolve, reject) => {
        console.log('user info is alynyar');
        setTimeout(() => {
            if(Id && Uname)resolve({id: Id, name: Uname});
            else reject('name or Id is not found', null);
        }, 1000);
    })
}
function getUserPassword(userData){
    return new Promise((resolve, reject) => {
        console.log('info alyndy', userData);
        console.log('proverka passworda');
        const password = '12345';
        setTimeout(() => {
            if(password)resolve(password);
            else reject('password is not found', null);
        }, 800);
    })
}
function checkPassword(pass) {
            if(pass === '12345') console.log(true);
            else console.log(false);
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(pass === '12345') resolve('sessiya ustunlikli saklanyldy');
            else reject('passwordy yalnysh yazma esek');
        }, 500);
    })
}
async function chtoto() {
    try{
        const userData = await getUserId(1, 'Ahmet');
        const pass = await getUserPassword(userData);
        const check = await checkPassword(pass);
        console.log(check);
    }catch(err){
        console.log(err);
    }
}
chtoto()