const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Todo = require('./models/todo');

const port = 3000

app.set("view engine", "ejs")
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect("mongodb://localhost:27017/tododb")
  .then(() => console.log(" MongoDB connected successfully"))
  .catch((err) => console.error(" MongoDB connection error:", err));



app.get('/', (req, res) => {
    Todo.find()
    .then(result =>{
        res.render("index", {data: result})
        console.log(result)
    })
});


app.post("/",(request, response)=>{
    const todo = new Todo({
        todo: request.body.todovalues
    })
    todo.save()
    .then(result =>{
        response.redirect("/")
    })
})

app.delete("/:id",(request, response) =>{
    Todo.findByIdAndDelete(request.params.id)
    .then(result =>{
        console.log(result)
})
})



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});





// const express = require('express');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const Todo = require('./models/Todo');

// dotenv.config();
// const app = express();

// app.use(express.json());
// app.use(cors());

// // ✅ MongoDB connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('✅ Connected to MongoDB'))
//   .catch(err => console.error('❌ MongoDB connection error:', err));

// // ----------------------------
// // 📌 CRUD API ROUTES
// // ----------------------------

// 🟢 CREATE a new task
// app.post('/', async (req, res) => {
//   try {
//     const todo = new Todo({
//       todo: req.body.todo,
//       completed: req.body.completed || false
//     });
//     const savedTodo = await todo.save();
//     res.status(201).json(savedTodo);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // 🔵 READ all tasks
// app.get('/', async (req, res) => {
//   try {
//     const todos = await Todo.find();
//     res.json(todos);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // 🟣 UPDATE a task by ID
// app.put('/:id', async (req, res) => {
//   try {
//     const updatedTodo = await Todo.findByIdAndUpdate(
//       req.params.id,
//       { todo: req.body.todo, completed: req.body.completed },
//       { new: true }
//     );
//     res.json(updatedTodo);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // 🔴 DELETE a task by ID
// app.delete('/:id', async (req, res) => {
//   try {
//     await Todo.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Todo deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------------------
// // 🚀 Start Server
// // ----------------------------
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));





