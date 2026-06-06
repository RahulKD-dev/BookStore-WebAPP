import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import bookRoutes from "./route/book.route.js"
import userRoute from "./route/user.route.js"


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 1691;
const URI = process.env.MongoDbURI;
//Connecting Database
main().catch(err => console.log(err));
async function main(){
    if(!URI) throw new Error("MongoDbURI is not defined in .env file");
    await mongoose.connect(URI);
    console.log("Database Connected");
}
//defining Routes

app.use("/book", bookRoutes)
app.use("/user",userRoute)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
