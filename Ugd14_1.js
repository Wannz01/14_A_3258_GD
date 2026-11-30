class Coffee {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 15000 : 22000;
  }

  describe() {
    return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class Tea {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 12000 : 18000;
  }

  describe() {
    return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class DrinkFactory {
  createDrink(type, name, size) {
    if (size !== "small" && size !== "large") {
      throw new Error("Invalid size!");
    }

    const drinkType = String(type).toLowerCase();
    if (drinkType === "coffee") {
      return new Coffee(name, size);
    }
    if (drinkType === "tea") {
      return new Tea(name, size);
    }

    throw new Error("Unknown drink type!");
  }

  static createDrink(type, name, size) {
    return new DrinkFactory().createDrink(type, name, size);
  }
}

class OrderManager {
  static instance = null;

  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }

  addOrder(drink) {
    this.orders.push(drink);
  }

  printReceipt() {
    this.orders.forEach((drink) => {
      console.log(drink.describe());
    });

    const totalOrders = this.orders.length;
    const subtotal = this.orders.reduce((total, drink) => total + drink.price, 0);
    const hasDiscount = totalOrders >= 2;
    const discount = hasDiscount ? subtotal * 0.1 : 0;
    const totalPay = subtotal - discount;

    console.log(`Total pesanan: ${totalOrders}`);
    console.log(`Subtotal: Rp${subtotal}`);
    console.log(`Diskon (${hasDiscount ? "10%" : "0%"}): Rp${discount}`);
    console.log(`Total bayar: Rp${totalPay}`);
  }
}

// Program Utama
const factory = new DrinkFactory();
const m1 = new OrderManager();
const m2 = new OrderManager();

console.log(`Singleton valid: ${m1 === m2}`);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
  factory.createDrink("juice", "Mango", "small");
} catch (error) {
  console.log(`Error: ${error.message}`);
}

try {
  factory.createDrink("tea", "Lemon", "medium");
} catch (error) {
  console.log(`Error: ${error.message}`);
}

m1.printReceipt();