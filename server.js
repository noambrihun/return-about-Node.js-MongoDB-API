// import express//
const express = require('express');
const mongoose = require('mongoose'); // to connect to the database //

const app = express();
const port = 3000;

app.use(express.json()) // to parse the request body as json //

// connect to the database //
mongoose.connect( "mongodb+srv://Iamnoam_23:kingbr123@noam.cyi4okn.mongodb.net/tasksdb?appName=noam")//mongo db connection string //
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));


// middleware to parse the request body as json //

// create a task schema //
const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: String,
    createdAt: Date
});

// create a task model //
const Task = mongoose.model('Task', taskSchema);

// route to get all tasks //
app.get('/', (req, res) => {
    res.json({message: 'api is working'});
});

// create a route for the tasks path
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
    res.json( tasks );
});

// create a post route for the tasks path
app.post('/tasks',async (req, res) => {
    const newTask = new Task({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status || "todo",
      createdAt: new Date(), 
    })
  
    await newTask.save();
    res.status(201).json(newTask);// 201 is the status code for created // 
  });
  

// start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
