Напишіть програму, яка отримує вік користувача (збережіть у змінну) та виводить у консоль:

let a=40
if (a<12)
{
console.log("Дитина")  
}
else if (a>=12 && a<18)
{
console.log("Підліток")
}
else if (a>=18 && a<65)
{
console.log("Дорослий")  
}
else
{
console.log("Пенсіонер")
}


Є числова оцінка від 0 до 100. Використовуючи switch(true) та умови в case, виведіть літерну оцінку:
let score=80
switch (true)
{
  case (score>=90 && score<=100):
    console.log("A");
    break;
    
  case (score>=70 && score<90):
    console.log("B");
    break;
  
  case (score>=50 && score<70):
    console.log("C");
    break;
    
  case (score>=0 && score<50):
    console.log("F");
    break;
    
  default:
    console.log("Невірний бал");
}


Створіть змінну month з числом від 1 до 12. Використовуючи switch з групуванням (без break між певними case), виведіть назву сезону:

let month=8
switch (month)
{
  case(1):
  case(2):
  case(12):
    console.log("Зима");
  break;
  
  case(3):
  case(4):
  case(5):
    console.log("Весна");
  break;
  
  case(6):
  case(7):
  case(8):
    console.log("Літо");
  break;
  
  case(9):
  case(10):
  case(11):
    console.log("Осінь");
  break;
  
  default:
  console.log("Невірне значення");
}


Використовуючи цикл for, виведіть числа від 1 до 30.
for (let i=1; i<=30; i++)
{
    if (i%3 ===0 && i%5 === 0)
    {
        console.log("FizzBuzz")
    }
    else if(i%3 === 0)
    {
        console.log("Fizz")
    }
    else if (i%5 ===0)
    {
        console.log("Buzz")
    }
	else 
	{console.log(i)}
}



let n=91
let a=2
while (a<=n)
{
  if(n % a ===0)
  {
    console.log("Найменший дільник " + a);
    break;
    }
    a++
}

Виведіть усі числа від 1 до 100, які НЕ містять цифру 3 та цифру 7. Використайте continue для пропуску "нещасливих" чисел.
for (let i=1; i<100; i++)
{
  let numstr=String(i);
  if (numstr.includes('3') || numstr.includes('7')){
    continue;
    }
    console.log(i);
}

Створіть функцію greet(name, greeting), яка повертає рядок привітання. Якщо name не передано - використовувати "Гість", якщо greeting не передано - "Привіт".

function greet(name="Гість", greeting="Привіт")
{
  return `${greeting}, ${name}`;
  }
console.log (greet());
console.log (greet("Денис"));
console.log (greet("Оля", "Вітаю"))

Створіть змінну calculate. Використовуючи switch, присвойте їй різні Function Expression в залежності від значення змінної operation:
let operation = "add"; 
let calculate;

switch (operation) {
    case "add":
        calculate = function(a, b) {
            return a + b;
        };
        break;

    case "subtract":
        calculate = function(a, b) {
            return a - b;
        };
        break;

    case "multiply":
        calculate = function(a, b) {
            return a * b;
        };
        break;

    case "divide":
        calculate = function(a, b) {
            if (b === 0) {
                return "на нуль ділити не можна!";
            }
            return a / b;
        };
        break;

    default:
        console.log("невідома операція!");
}

if (calculate) {
    console.log(calculate(10, 5)); 
}

Напишіть функцію repeatAction(n, callback), яка викликає передану функцію callback рівно n разів, передаючи їй поточний номер ітерації (починаючи з 1).
function repeatAction(n, callback) {
  for (let i = 1; i <= n; i++) {
    callback(i); 
  }
}
repeatAction(3, console.log);
repeatAction(4, function(i) 
{
console.log("Крок " + i + " з 4");
});

Напишіть функцію generatePassword(length), яка генерує випадковий пароль заданої довжини із букв (великих та малих) і цифр. За замовчуванням довжина — 8 символів.
function generatePassword(length = 8) 
{
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let password = "";

  for (let i = 0; i < length; i++) 
  {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

console.log(generatePassword());     
console.log(generatePassword(12));  