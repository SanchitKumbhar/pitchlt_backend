const express = require('express')
const dotenv = require('dotenv')
const { connect } = require('mongoose')
const connectDB = require('./config/config')
const router = require("./router/router")
const multer = require("multer")
dotenv.config()
connectDB();
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:false}))

const port = 3000

const storage = multer.diskStorage({
  destination:function (req,res,cb){
    return cb(null,"./media");
  },
  filename : function(req,file,cb){
    return cb(null,`${Date.now()}-${file.originalname}`);
  }
})
const upload = multer({storage});


app.use("/api/auth",router);
app.post("/uploads",upload.single("media1"),(req,res)=>{
  
})
app.listen(port,() => {
  console.log(`Example app listening on port ${port}`)
})
