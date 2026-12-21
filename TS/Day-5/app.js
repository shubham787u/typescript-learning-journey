"use strict";
//! Notes - For running the code - tsc app.ts --watch or npx tsc app.ts --watch
//! Categories of data types--
// 1. Primitive Types -  number, string, boolean, null, undefined, bigint, symbol
// 2. Object Types
// 3. Special Types
// 4. Advanced Types
// 5. Functions Types
//! 1. Primitive Types - It is in-build data types in TS - number, string, boolean, null, undefined, bigint, symbol
//! a. number--
//syntex- var var_name : data_type = value;
// var num:number = 10;
// var num:number = 10.10;
// var num1: number= 10;
// var num2: number = 30;
// var num3: number = 30;
// var total: number = num1 + num2 + num3;
// console.log(total);
// var oct:number = 0o100001; //oct value with o
// var hexa:number = 0b00001; // hexa value with b
// var binary:number = 0x100001; // binary value with x
// console.log(oct + 10);
// var item: number = 100;
// var item2= "50";
// var item2Converted = Number(item2)
// console.log(item +  item2Converted);
//! or 
// var item: number = 100;
// var item2= "50";
// var item2Converted = +item2
// console.log(item + item2Converted);
// var data = 30;
// data = 40
// data = "Shubham"
//! b. Symbol--
// const sym1 = Symbol();
// const sym2 = Symbol('description');
// const sym3 = Symbol('description');
// console.log(sym1 === sym2); //false
// console.log(sym2 === sym3); //false
