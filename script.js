// 1. Об'єкт користувача
const user = {
  name: "Дарина",
  age: 27,
  greet() {
    console.log(`Привіт, я ${this.name}`);
  }
};
user.greet();

// 2. Об'єкт-калькулятор
const calculator = {
  add(a, b) {
    console.log(a + b);
  },
  subtract(a, b) {
    console.log(a - b);
  },
  multiply(a, b) {
    console.log(a * b);
  },
  divide(a, b) {
    if (b === 0) {
      console.log("Помилка: ділення на нуль!");
    } else {
      console.log(a / b);
    }
  }
};
calculator.add(10, 2);
calculator.subtract(10, 2);
calculator.multiply(10, 2);
calculator.divide(10, 2);
calculator.divide(10, 0);

// 3. Об'єкт-рахунок
const account = {
  balance: 1000,
  deposit(sum) {
    if (sum <= 0) {
      console.log("Сума поповнення має бути більшою за 0");
      return;
    }
    this.balance += sum;
    console.log(`Баланс поповнено на ${sum}. Поточний баланс: ${this.balance}`);
  },
  withdraw(sum) {
    if (sum <= 0) {
      console.log("Сума зняття має бути більшою за 0");
      return;
    }
    if (sum > this.balance) {
      console.log(`Недостатньо коштів! Спроба зняти: ${sum}. Доступно: ${this.balance}`);
      return;
    }
    this.balance -= sum;
    console.log(`Знято ${sum}. Поточний баланс: ${this.balance}`);
  }
};
console.log(account.balance);
account.deposit(500);
account.withdraw(200);
account.withdraw(2000);

// 4. Об'єкт-прямокутник
const rectangle = {
  width: 10,
  height: 5,
  area() {
    const result = this.width * this.height;
    console.log(`Площа прямокутника: ${result}`);
    return result;
  },
  perimeter() {
    const result = 2 * (this.width + this.height);
    console.log(`Периметр прямокутника: ${result}`);
    return result;
  }
};
rectangle.area();
rectangle.perimeter();

rectangle.width = 20;
rectangle.height = 10;
rectangle.area();
rectangle.perimeter();
