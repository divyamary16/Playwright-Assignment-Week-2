// add elements to an array using push method

//let numbers = [10, 20, 30];
//numbers.push(40);
//console.log(numbers);


// let numbers = [10, 30, 50, 70, 90];
//numbers.push(100, 150, 200, 400, 1000);
//console.log(numbers);


// Use pop() to remove the last element

//let numbers = [10, 20, 30, 50, 80];
//numbers.pop();
//console.log(numbers);

//let words = "login was interpreted for user".split(" ");
//words.pop();
//console.log(words);

//use shift() to remove the first element

//let browser = ["chrome", "firefox", "safari", "edge"];
//browser.shift();
//console.log(browser);

//let words = ["testleaf", "assignment", "week2", "javascript"];
//words.shift();
//console.log(words);


//Use unshift() to add an element at the beginning

//let numbers = [10, 20, 30, 50, 80];
//numbers.unshift(5);
//console.log(numbers);

//let browser = ["firefox", "safari", "edge"];
//browser.unshift("chrome");
//console.log(browser);


//Use includes() to check whether an element exists

//let numbers = [0, 50, 130, 450, 800, 1000];
//console.log(numbers.includes(50));
//console.log(numbers.includes(100));
//console.log(numbers.includes(1000));

//let words = ["testleaf", "javascript", "assignment", "typescript", "automation"];
//console.log(words.includes("typescript"));
//console.log(words.includes("manual"));


//Use indexOf() to find the position of an element
//let courses = ["JavaScript", "Playwright", "Selenium", "API Testing"];
//console.log(courses.indexOf("Selenium"));

//let orderStatus = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];
//console.log(orderStatus.indexOf("Shipped"));
//console.log(orderStatus.indexOf("Cancelled"));
//console.log(orderStatus.indexOf("Pending"));  

//Use join() to convert array into string

//let words = ["Playwright", "Automation", "Course"]
//let result = words.join(" ");
//console.log(result);

//let courses = ["Salesforce", "Apex", "Visualforce", "Lightning"];
//let result = courses.join("-")
//console.log(result);
//let result1 = courses.join(", ")
//console.log(result1);   
//let result2 = courses.join("/")
//console.log(result2);


//Use reverse() to reverse the array

//let course = "Playwright";
//let len = course.length; // 10
//let rev = "";
//for (let i = len - 1; i >= 0; i--) {
//    rev += course[i];
//}
//console.log(rev);

//let tool = "Automation";
//let len = tool.length;
//let rev = "";
//for (let i = len - 1; i >= 0; i--) {
//    rev += tool[i];
//}
//console.log(rev);


//Use sort() to sort the array

//let courses = ["Salesforce", "Apex", "Visualforce", "Lightning"];
//courses.sort();
//console.log(courses);   

//let numbers = [50, 10, 40, 20, 30, 5, 1];
//numbers.sort((a, b) => a - b)
//console.log(numbers);

//let numbers = [50, 10, 40, 20, 30, 5, 1];
//numbers.sort ((a,b) => b-a);
//console.log(numbers);

//let marks = [95, 25, 75, 10, 60, 40]
//marks.sort((a, b) => a - b)
//console.log(marks);
//marks.sort((a, b) => b - a)
//console.log(marks);