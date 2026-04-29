function login(id, name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve = `Twaryn ady ${name} idsy bolsa ${id}`;
    }, 1000);
  });
}

function password(parol) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("paroly giriz");
      if (parol == 12345) {
        resolve(true);
      } else {
        reject(false);
      }
    }, 800);
  });
}
login(1, "Ahmet").then((text) => console.log(text));
password(12345)
  .then((pass) => console.log(pass))
  .catch((not) => console.log(not));
if (pass) {
  setTimeout(() => {
    console.log("sessiony kutardyn");
  }, 500);
}
// let atid;
// function login(id, name, callback){
//     setTimeout(() => {
//         atid=`Twaryn ady ${name} idsy bolsa ${id}`
//     }, 1000)
//     callback(atid)
// }
// function password(parol, callback){
//     setTimeout(() => {
//         console.log('paroly giriz');
//         if (parol == 12345)
//             callback(true);
//         else callback(false)
//     }, 800)
// }

// function session(callback){
//     setTimeout(() => {
//         if(password) console.log('Sessiya ustunlikli saklanyldy')
//     }, 500)
//     callback()
// }
// login((1, "Ahmet", (user) => console.log(user)) ,{
//     password((12345, (boolean) => console.log(boolean)),{
//         session(text => console.log(text));
//     })
// })
