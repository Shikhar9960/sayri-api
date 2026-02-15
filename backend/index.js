import  express  from "express";
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const PORT = process.env.PORT || 3000

console.log(PORT)



const app = express()

app.use(cors())
app.use(express.static('dist'))

app.get('/',(req,res)=>{
    res.send("This is the home page url")
})

app.get('/login',(req,res)=>{
    res.send("this is the login page")
})

app.get('/signup',(req,res)=>{
    res.send("this is the signup page")
})

app.get('/api/sayri',(req,res)=>{
    const sayri =[
        {
            id :1,
            title : "this is the sayri",
            description:"tujhe deakha toh deakhta reh gya"
        },
        {
            id:2,
            title:"this is the sayri 2",
            description:"sona chandi ek taraf tera hona ek taraf"
        },
        {
            id :3,
            title : "this is the sayri",
            description:"tujhe deakha toh deakhta reh gya"
        },
        {
            id:4,
            title:"this is the sayri 2",
            description:"sona chandi ek taraf tera hona ek taraf"
        },
        {
            id :5,
            title : "this is the sayri",
            description:"tujhe deakha toh deakhta reh gya"
        },
        {
            id:6,
            title:"this is the sayri 2",
            description:"sona chandi ek taraf tera hona ek taraf"
        },
    ]
    res.json(sayri)
})


app.listen(PORT,(req,res)=>{
    console.log(`this app is listening at ${PORT}`)
})
