require('dotenv').config()
const express = require('express')
const cors = require('cors')

//services
const weatherRoute = require('./routes/weather');

const app = express()
const PORT = process.env.PORT || 3000
// const FRONTEND = process.env.FRONTEND_URL


// Middleware
app.use(cors())
app.use(express.json())

app.use('/',weatherRoute)

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
