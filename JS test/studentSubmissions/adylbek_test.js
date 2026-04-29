// ASYNC/AWAIT
function getUser(userName, password){
    return new Promise((resolve,reject)=>{
        console.log("Getting user information...");
        setTimeout( () => {
             if(!userName || !password ){ reject("Error occured while getting user information, try again!")}
        else resolve({id: 1, name: userName, key: password})
        }, 1000);
    })
}
function checkInfo(userinfo){
    return new Promise((resolve, reject)=>{
        console.log("User Information was successfully gained!");
        console.log("Checking the password...")  
        setTimeout(()=>{ 
            if(userinfo.key !== '12345') reject("Wrong password, try again!")
        else {resolve(true)}
        }, 800)
        })
        
}

    
async function work(){
    try {
        const info = await getUser('Ahmet', '12345');
        const permission = await checkInfo(info);
        if(permission) {console.log(`Welcome ${info.name}!`);}
    } catch (error) {
        console.log(error);
    }finally{
        console.log(`SESSION FINISHED!`);
    }
}
work();


// ----------------------------------------------------------------------------------------------------------------
//CHAIN
// function getUser(userName, password){
//     return new Promise((resolve,reject)=>{
//         console.log("Getting user information...");
//         setTimeout( () => {
//              if(!userName || !password ){ reject("Error occured while getting user information, try again!")}
//         else resolve({id: 1, name: userName, key: password})
//         }, 1000);
//     })
// }
// function checkInfo(userinfo){
//     return new Promise((resolve, reject)=>{
//         console.log("User Information was successfully gained!");
//         console.log("Checking the password...")  
//         setTimeout(()=>{ 
//             if(userinfo.key !== '12345') reject("Wrong password, try again!")
//         else {resolve(`Welcome ${userinfo.name}!`)}
//         }, 800)
//         })
        
// }
// getUser('Ahmet', '12345')
//     .then(info => checkInfo(info)) 
//     .then(status => console.log(status))
//     .catch(err => console.log(err))
// -----------------------------------------------------------------------------------------------
//CALLBACK HELLLLL

// function getUser(userName, password, callback) {
//     console.log("Getting user information...");
//     setTimeout(() => {
//         if(!userName || !password) callback("Error occurred while getting user information, try again!");
//         else callback(null, { id: 1, name: userName, key: password });
//     }, 1000);
// }
// function checkInfo(userInfo, callback) {
//     console.log("User Information was successfully gained!");
//     console.log("Checking the password...")
//     setTimeout(() => {
//         if(userInfo.key !== '12345') callback("Wrong password, try again!")
//          else callback(null, true);
//     }, 800);
// } 

// getUser('Ahmet', '12345',(err, user) =>{
//     if(err){
//         console.log(err);
//         console.log("SESSION FINISHED!")
//         return;
//     }
//     checkInfo(user, (err) => {
//         if(err) console.log(err)
//         else console.log("Welcome!")
//         console.log("SESSION FINISHED!")
//     })
// })