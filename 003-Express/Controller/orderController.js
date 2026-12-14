import database from "../Db/database.js";
const orders = database.orders
const users =  database.users
const products = database.products
const orderItems = database.order_items


//get all the orders + order items + customer who placed the order
export const getAllOrders = (req, res) => {
    const allOrders = orders.map((order)=> {
        //customer who placed the order
        const customer = users.find((u) => u.id === order.user_id)

        const items = orderItems
        .filter((item) => item.order_id === order.id)
        .map((item) => {
            const product = products.find((p) => p.id ===item.product_id)

            return {...item,product }
        })
        
        return { ...order,customer,items }

    })
    return res.json({
        "count": allOrders.length,
        "orders": allOrders
    })
    
}


//get all orders from a specific user + the items


//get a single order + items