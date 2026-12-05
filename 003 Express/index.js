import express from 'express'
import chalk from 'chalk'

const app = express();

//Mock Database
const products= [
    {id:1, product_name:"A", price:70, category:"food"},
    {id:2, product_name:"B", price:90, category:"Home"},
    {id:3, product_name:"C", price:170, category:"fashion"},
    {id:4, product_name:"D", price:100, category:"Electronics"},
]

//endpoints
//health endpoint
app.get("/health",(req, res) => {
    res.json({status: "ok"})
})

//returns all the products
app.get("/all",(req,res)=>{
    res.json(products)
})

//returns only 1 product by id
app.get("/products/:id",(req, res)=>{
    const id = req.params.id
    console.log(id)
    const product=products.find((p)=>p.id===Number(id))
    if(!product){
        return res.status(404).json({error:"product not found"})
}
     res.json(product)
})

//filter products by category
app.get("/products",(req,res) => {
    const category=req.query.category;
    console.log(category)
    const filteredproducts=products.filter((p)=>p.category===category)
    if(filteredproducts.length===0){
        return res.status(404).json({error: "category not found"})
    }
    res.json(filteredproducts)
})



app.listen(3001, () => {
    console.log(chalk.yellow(`server is running on http://localhost:3001`))
})