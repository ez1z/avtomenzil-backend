 const task = process.argv[2] ///looooooooooooook
function getUser(user) {
 return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!user) {
        reject("Osipka at");
      } else {
        console.log("ulanyjynyn maglumatyny alyaryn...");
        resolve({ id: user, name: "Aman" });
      }
    }, 1000);
  });
}
function getPass(passowrd) {
   return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!passowrd) {
        reject("Osipka kod");
      } else {
        console.log("Ulanyjynyn kody alynyar...");
        if(passowrd === task){
        setTimeout(() => {
            console.log("Sesiya ustunlikli...");
             console.log("true");
        }, 500);
        }else {
            console.log("false");
        }
      }
    }, 800);
  });
}

// getUser('aman')
// //   getPass('12345')
//  .then(passowrd => getPass('12345'))
//   .catch((error) => {
//     console.error("Osipkaly: ", error);
//   })

async function test() {
    try {
        const user = await getUser('aman')
        const passowrd = await getPass('12345')
        
    } catch (error) {
        console.error('samsyk')
    } finally {
        console.log('--THIS IS THE END---');
        
    }
}
test()