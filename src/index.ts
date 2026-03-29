
interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
}


enum UserRole {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER",
}

class User {
  constructor(
    public id: number,
    public username: string,
    public email: string,
    public role: UserRole,
  ) {}
}
 

interface CartItem {
  product: Product;
  quantity: number;
}

class Cart {
  private items: CartItem[] = [];

  
  addItem(product: Product, quantity: number): void {
    const productExists = this.items.some(
      (item) => item.product.id === product.id,
    );

    if (productExists) {
      this.items = this.items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    } else {
      this.items.push({ product, quantity });
    }
  }

  
  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  
  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }

  
  getItems(): CartItem[] {
    return this.items;
  }
}


const category1: Category = { id: 1, name: "Roupas" };

const product1: Product = {
  id: 1,
  name: "Camiseta",
  price: 50,
  category: category1,
};

const product2: Product = {
  id: 2,
  name: "Calça",
  price: 120,
  category: category1,
};

const user = new User(1, "Somgeane", "somgeane@email.com", UserRole.CUSTOMER);

const cart = new Cart();

cart.addItem(product1, 2);
cart.addItem(product2, 1);
cart.addItem(product1, 3); 

console.log("Itens:", cart.getItems());
console.log("Total de unidades:", cart.getTotalItems());
console.log("Preço final:", cart.getFinalPrice());
