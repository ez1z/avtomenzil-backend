// function getuserid(userid, callback) {
//     setTimeout(() => {
//         console.log('Getting username...')
//         if (userid != 'Ahmet') {
//             callback(`Username ${username} was not saved`)
//         }
//     }, 1000);
// }
// function getuserpassword(password, callback) {
//     setTimeout(() => {
//         const pass = 12345;
//         console.log('checking password,please wait...')
//         if (password === pass) callback(console.log('Session saved'))
//         else callback(console.log('Session failed'))
//     }, 800);
// }
// getuserid('Ahmet', (err, username) => {
//     if (err) return console.error(err)
//     getuserpassword((err) => {
//         if (err) return console.log(err)
//     })
// })

function getuserid(username, callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Getting username...')
            if (username != 'Ahmet') {
                reject(`${username} user yok`)
            } else {
                resolve('Getting info...')
            }
        }, 1000);
    })
}

function getuserpassword(password, callback) {
 return new Promise((resolve,reject)=>{
       setTimeout(() => {
        const pass = 12345;
        console.log('checking password,please wait...')
        if (password === pass) resolve('Session saved')
        else reject('Session failed')
    }, 800);
 })
}
getuserid(1,'1245')
            .then((getuserid)=> getuserpassword)
            .then(()=> getuserpassword)
            .catch(err => console.error(err))
            .finally(console.log('All is done!'))
