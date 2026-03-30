const express = require ("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const userRouter = require("./Routes/userRoutes");
app.use ("/users", userRouter);

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});