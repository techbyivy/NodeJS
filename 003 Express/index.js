import express from 'express'
import chalk from 'chalk'
import productRoute from './Routes/products.routes.js'
import database from './Db/database.js'

console.log(database.users)
const app = express();

//middleware
app.use(express.json())

app.post('/add-product', (req, res) => {
  // save product here
  res.status(201).json({ message: 'Product added' });
});

app.use("/products", productRoute)

//health endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})

app.listen(3001, () => {
    console.log(chalk.yellow(`server is running on http://localhost:3001`))
})
 
//http://localhost:3001/products/add