// ---CALLBACK--

// function getUser(userId, callback) {
//   setTimeout(() => {
//     console.log("Ulanyjy alnyar");
//     if (!userId) console.log(`${userId} is not available`);

//     callback(null, { id: userId, name: "Strange", password: "12345" });
//   }, 0);
// }

// function getUserInf(user, callback) {
//   setTimeout(() => {
//     if (!user) console.log(`${user} is not alive`);
//     else {
//       console.log(`Ulanyjy informasiya alyndy`);
//     }
//     callback(null, user.password);
//   }, 1000);
// }

// function getPassword(password, callback) {
//   setTimeout(() => {
//     if (password === "12345") {
//       console.log("Correct password");
//       callback(null, true);
//     } else {
//       console.log(`${password} is not correct`);
//     }
//   }, 800);
// }

// function truePassword(ans, callback) {
//   setTimeout(() => {
//     console.log('Sessiya is succesfully saklandy');
//     callback(null);
//   }, 500);
// }

// getUser(undefined, (err, user) => {
//   if (err) return console.error(err);

//   getUserInf(user, (err, password) => {
//     if (err) return console.warn(err);

//     getPassword(password, (err, ans) => {
//       if (err) return console.log(err);

//       truePassword(ans, (err) => {
//         if (err) return console.log(err)

//           console.log("All done!");
          
//       })
//     });
//   });
// });

// ---PROMISE---

function getUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("User alynyar");
      if (!userId) reject(`${userId} is not available`);
      resolve({
        id: userId,
        name: "Strange",
        password: "12345",
      });
    }, 1000);
  });
}

function getUserInf(user) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("User alyndy");
      if (!user) reject(`${user} is not alive`);
      resolve(user.password);
    }, 500);
  });
}

function getPassword(password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Password barlanyar");
      if (password == "12345") {
        console.log("true password");
        resolve(true);
      } else reject(`${password} is not correct password`);
    }, 800);
  });
}

function truePassword(ans) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Sessiya ustunlikli saklandy");
    }, 500);
  });
}

// getUser(1)
//   .then((user) => getUserInf(user))
//   .then((password) => getPassword(password))
//   .then((ans) => truePassword(ans))
//   .then((message) => console.log(message))
//   .catch((err) => console.error(err))
//   .finally(() => console.log("---FINISHED---"));

// ---ASYNC----

async function display() {
  try {
    const user = await getUser(1);
    const password = await getUserInf(user);
    const ans = await getPassword(password);
    const message = await truePassword(ans);
    console.log(message);
  } catch (error) {
    console.error("Tupoy ctoli?");
  } finally {
    console.log("---FINISHEDMISH---");
  }
}

display();
