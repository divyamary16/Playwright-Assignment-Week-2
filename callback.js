//Step1: Declare a global variable 

//let browser = "chrome";

// Step 2: Create a function that accepts a callback
//function checkBrowserVersion(callback) {

    // Simulate a 2-second delay
    //setTimeout(() => {
      //  callback(browser);
  //  }, 2000);

//}

// Step 3: Create a callback function
//function displayBrowserVersion(version) {
    //console.log("Browser version using callback: " + version);
//}

// Step 4: Call the function
//checkBrowserVersion(displayBrowserVersion);

//using promise

// Declare a global variable
let browser = "Chrome";

// Create a function that returns a Promise
function checkBrowserVersion() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (browser === "Chrome") {
                resolve(browser);
            } else {
                reject("Browser is not available");
            }

        }, 2000);

    });
}

// Call the Promise
checkBrowserVersion()
    .then((version) => {
        console.log("Browser version using Promise: " + version);
    })
    .catch((error) => {
        console.log(error);
    });