/** Problem 06 :  (Current Salary )  */
var startingSalary = 45000;
var experience = 30;
// var startingSalary = 30000;
// var experience = 40;
// var startingSalary = 15000;
// var experience = 3;
//write your code here
var prasent = 5 / 100;
// console.log(prasent);
for (var i = 1; i <= experience; i++){
  var startingSalary = (startingSalary + startingSalary * prasent); 
  // console.log(startingSalary);
}
 console.log(startingSalary.toFixed(2));