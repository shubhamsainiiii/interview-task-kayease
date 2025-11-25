const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors')
const mongoUrl = 'your_mogoDBURL'
mongoose.connect(mongoUrl);
const app = express();
const port = 8888;
app.use(express.json());
const contactRouter = require('./Routes/ContactRoute')

app.use(cors({
    origins: [
        "http://localhost:5173", "http://localhost:8888"
    ]
}))
app.use('/contact', contactRouter)

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})