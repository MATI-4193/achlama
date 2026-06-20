const express = require("express");
const cors = require("cors");

const app = express();

const usersRouter = require("./Routers/userRouter");
const ordersRouter = require("./Routers/ordersRouter");
const mothersRouter = require("./Routers/mothersRouter");
const feedingRouter =
require("./Routers/feedingRouter");
const adminRouter = require("./Routers/adminRouter");


app.use(cors());
app.use(express.json());

app.use("/users", usersRouter);
app.use("/orders", ordersRouter);
app.use("/mothers", mothersRouter);
app.use("/feeding", feedingRouter);
app.use("/admin", adminRouter);
app.listen(3001, () => {
  console.log("Server running on port 3001");
});