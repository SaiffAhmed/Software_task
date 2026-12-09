/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

// var fileName= "#exp.mp4";
// var fileName= "docx.xpdf";
// var fileName= "slipdf.txt";


if(fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx"))
{
    console.log("Store");
}
else{
    console.log("Delete");
}