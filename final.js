/** Problem -01 ( Divide the Asset ) */
var area = 800;
// var area = 100;
// var area = 15;
// var area = 2060;
//write your code here
var somanVag = area / 2;
console.log(somanVag);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
// var money = 45000;
// var money = 9999;
//write your code here
if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("cycle");
  }  else {
    console.log("chocolate")
    }




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
// var lastDay = 4;
// var lastDay = 6;
//write your code here
for (let day = 1; day <= lastDay; day++){
  if (day % 3 === 0) {
    console.log(day + "- medicine");
  } else {
    console.log(day + "- rest");
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
// var fileName= "result.pdf";
// var fileName= "data.docx";
// var fileName= "pdfData.jpg";
// var fileName= "#exp.mp4";
// var fileName= "docx.txt";
// var fileName= "docx.xpdf";
// var fileName= "slipdf.txt";
//write your code
var filelist = ["resuslt", "data.docx", "pdfData.jpg", "#exp.mp4", "docx.txt", "docx.xpdf", "slipdf.txt"]
if (
  fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx") 
) {
  console.log("Store");
} else {
  console.log("Delete");
 }

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
// var student = { name: "monu" , roll: 99,department: "eee"  };
// var student = { name: "mewo" , roll: 96 ,department: "cse"  };

//write your code here
var email = student.name + 1014 + '.' + 'css' + '@' + 'ph' + '.' + 'ac' + '.' + 'bd';
console.log(email);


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
 
