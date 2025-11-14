// Question no 1

// let firstName = prompt("Enter your first name")
// let lastName = prompt("Enter your last name")
// let concat = firstName + " " + lastName
// console.log(concat);
// alert("Assalam o alokium")

// Question 2


// let userPhone = prompt("Enter your mobile")

// for (let i =1 ;i<= userPhone.length;i++){
// document.writeln("My favirote phone this: ",userPhone," The lenght is: ",userPhone.length);
// break;
// }

// Question 3
// let pk = "Pakistan";
// let returne = pk.length;

// console.log(returne);

// console.log(pk[7]);

// Question 4

// let hello = "Hello world"

// // let l = hello.length[2]

// for (let i = 0; i<= hello.length ; i++){
//     console.log("last index of 'l': ",[hello[9]]);
//     break;
// }


// Question 5

// let pk = "Pakistan"

// for (let i= 1; i<= pk.length;i++){
//     console.log("Character index 3",pk[3]);
//     break;
// }

// Q6

// let firstName = "Muhammad";
// let lastName = "Arman";

// let fullName = firstName.concat(" ", lastName);
// console.log(fullName)


//  Q7
//  let city = "Hyderabad"
//  console.log(city.replace("Hyder","islam"))



// Q8 

// let message = "Ali and Sami are the best friends and they play cricket and fotball together."
// let newMessage = message.replace(/and/g, "&")
// console.log("New Message:", newMessage)

// Question 9

// let str = "472";
// console.log("Value: ",str);
// console.log("Type: ",typeof(str));

// let num = 472;
// console.log("Value: ", Number(num));
// console.log("Type: ",typeof(num));




// Question no 10


// let uperr = "peaunts";
// console.log(uperr);
// let up = uperr.toUpperCase()
// console.log("Upper case",up);

// Question no 11



// let value = prompt("Enter a name");;
// console.log("User case "  , value);
// let ret = value.split(" ")
// for (let i= 0; i< ret.length;i++){
//     let returnCase = ret[i][0].toUpperCase()
//     let removeValue = ret[i].slice(1)
//     let concat = " "+ returnCase + removeValue
//     console.log("Title case",concat);
//     // console.log(ret[i].toUpperCase().slice());
// }
// console.log(concat);


// Question no 12

// let stringNum = 35.36;

// console.log(stringNum);

// let str = stringNum.toString();
// let removeDot = str.replace(".","")
// console.log(removeDot);

// Question no 13


// let userName = prompt("Enter your username")
// for (let i = 0; i<userName.length;i++){
//     if(userName[i] === "@" ||userName[i] == "." || userName[i] ==="," || userName[i] === "!"){
//         console.log("Please enter a valid user name");
//     }else{
//         console.log("correct name");
//         break 
//     }
// }


// Question no 14

// let userItems = prompt("Enter your bakery items")

// let bakeryArr = ["cookie","cake","apple pie","chips","patties"]

// for (let i = 0 ; i< bakeryArr.length ; i++){
//     if (bakeryArr[i]== userItems){
//         console.log(bakeryArr[i],"is available at index",i,"in our bakery");
//     }
//     else{
//         console.log("We are sorry",userItems,"is not available in our bakery");
//     }
//     // console.log(bakeryArr[i]);
// }


// Question no 15




// Question no 16


// let university = "University of Karachi"

// let ans = university.split('')
// for (let i = 0; i< university.length; i++){
//     console.log(university[i]);
// }
// console.log(ans);

// Quesion no 17


// let pak = "Pakistan";

// let indexValue = pak.lastIndexOf("n");

// console.log(indexValue);


// Question no 18

// let str= "The quick brown fox jumps over the lazy dog"
// let lowerCase = str.toLocaleLowerCase()
// let count = lowerCase.match(/the/g).length
// console.log("Text:", str)
// console.log("There are", count, "occurrences of the word 'the'")