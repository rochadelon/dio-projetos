import * as cartService from "./services/cart.js"
import createItem from "./services/item.js"

const cart = []

const item = await createItem("hotwheels", 39.99, 2)
const item2 = await createItem("ferrari", 42, 3)

await  cartService.addItem(cart, item)
await  cartService.addItem(cart, item2)
await cartService.deleteItem(cart, item.name)

await cartService.removeItem(cart, 1)

await cartService.calculateTotal(cart)
await cartService.displayCart(cart)