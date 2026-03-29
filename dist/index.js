"use strict";
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "ADMIN";
    UserRole["CUSTOMER"] = "CUSTOMER";
})(UserRole || (UserRole = {}));
class User {
    constructor(id, username, email, role) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.role = role;
    }
}
class Cart {
    constructor() {
        this.items = [];
    }
    addItem(product, quantity) {
        const productExists = this.items.some((item) => item.product.id === product.id);
        if (productExists) {
            this.items = this.items.map((item) => item.product.id === product.id
                ? Object.assign(Object.assign({}, item), { quantity: item.quantity + quantity }) : item);
        }
        else {
            this.items.push({ product, quantity });
        }
    }
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    getFinalPrice() {
        return this.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }
    getItems() {
        return this.items;
    }
}
const category1 = { id: 1, name: "Roupas" };
const product1 = {
    id: 1,
    name: "Camiseta",
    price: 50,
    category: category1,
};
const product2 = {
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
