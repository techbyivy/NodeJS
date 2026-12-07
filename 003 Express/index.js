import express from 'express'
import chalk from 'chalk'
import productRoute from './Routes/products.routes.js'
import userRoutes from './Routes/user.routes.js'
import categoryRoutes from './Routes/category.routes.js'
import orderRoutes from "./Routes/orders.route.js"
import paymentRoutes from "./Routes/payments.routes.js"
import reviewRoutes from './Routes/reviews.routes.js'
const app = express();

//middleware
app.use(express.json())


app.use("/products", productRoute)
app.use("/users", userRoutes)
app.use("/categories", categoryRoutes)
app.use("/orders", orderRoutes)
app.use("/payments", paymentRoutes)
app.use("/reviews",reviewRoutes)

//health endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})

app.listen(3001, () => {
    console.log(chalk.yellow(`server is running on http://localhost:3001`))
})
 
//http://localhost:3001/products/add