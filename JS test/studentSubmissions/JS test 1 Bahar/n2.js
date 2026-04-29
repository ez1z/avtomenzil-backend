const register = {
  userId: "Ahmet",
  passW: "12345",
};

function user(userId, passW) {
  console.log("Loading ...");

  function getUser(userId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("Checking the Username");
        if (!userId) reject(`${userId} + is not available`);
        resolve({ id: userId, name: "Ahmet" });
      }, 1000);
    });
  }

  function getPsw(passW) {
    setTimeout(() => {
      console.log("Checking the Password");
    }, 800);
    setTimeout(() => {
      if (!passW) reject(`${passW} + is not available`);
      resolve({ name: "Password is correct" });
    }, 500);
  }
}

async function display() {
  try {
    const userID = getUser(1);
    const password = getPsw(passW);
    console.log("Sessiya ustunlikli saklandy");
  } catch (error) {
    console.error("Samsykmyya, try again");
  } finally {
    console.log("--Process is stopped--");
  }
}
display()