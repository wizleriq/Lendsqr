const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const EmployeeModel = require('./models/Employee')


const app = express()
app.use(express.json())
app.use(cors())
const PORT = 3000;
  
mongoose.connect('mongodb://localhost:27017/employee');

app.post('/login', (req, res) => {
  EmployeeModel.create(req.body)
  .then(employees => res.json(employees))
  .catch(err => res.json(err))
})

app.listen(3000, () =>{
  console.log(`server is running on port ${PORT}`)
});  