const mongoose=require('mongoose');

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/librarysystem");

const userSchema=mongoose.Schema({

    name:String,
    quantity: Number,
    author:String,
    category:String,
    price:Number
})

module.exports=mongoose.model('user',userSchema);                           