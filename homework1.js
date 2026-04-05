'number' + 3 + 3// number33: 
concatenation

null + 3 //3: 
null converts to 0, 0+3=3

5 && "qwerty"// "qwerty":
 all are true, && returns the last true value 

+'40' + +'2' + "hillel"; // 42hillel:
 40+2=42, then 42+hillel - concatenation 

'10' - 5 === 6; // false:
 10-5=5, 5===6 is false

true + false // 1: 
true is 1, false is 0, 1+0=1

'4px' - 3 // NaN:
 4px is NaN, NaN-3=NaN

'4' - 3 //1:
 4-3=1

'6' + 3 ** 0; //61:
3 ** 0= 1, '6'+1=61 - concatenation

12 / '6' //2:
12/6=2

'10' + (5 === 6); //10false:
5===6 is false, '10'+false = 10false - concatenation

null == '' //false:
null is only equal (==) to itself or undefined

3 ** (9 / 3); //27:
9/3=3, 3 ** 3 =27

!!'false' == !!'true' //true:
!!'false' is true, !!'true' is true, true==true

0 || '0' && 1 //1:
'0' && 1 = 1, 0 || 1 = 1

(+null == false) < 1; //false:
+null is 0. 0 == false is true. true < 1 converts to 1 < 1, which is false

false && true || true //true:
false && true = false, false || true = true

false && (false || true); //false:
false||true =true, false && true =false

(+null == false) < 1 ** 5; //false:
(+null == false) is true, 1** 5= 1, true<1 = false