const express = require("express");

const app=express()
const PORT=process.env.PORT || 5000
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const cors=require('cors')
const postRoutes = require('./routes/posts')

dotenv.config()
const MONGO_URI=process.env.MONGO_URI

app.use(express.json())
app.use(cors())

app.use('/posts',postRoutes)

mongoose
  .connect(MONGO_URI)
  .then(()=>console.log('connecting to database'))
  .catch(error=>console.log(error.message))
  


app.get('/',(req,res)=>{
  res.send('APT running')
})
app.get('/posts/test',(req,res)=>{
  res.send('Hello')
})

app.listen(PORT,()=>{
  console.log('Server running')
})