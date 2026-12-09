/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

// var experience = 3;
// var startingSalary = 15000;

// var experience = 40;
// var startingSalary = 30000;

var runningsalary = startingSalary;

for(var i=0; i<experience ;i++)
{
    runningsalary += runningsalary*.05;
}

console.log(parseFloat(runningsalary.toFixed(2)));
