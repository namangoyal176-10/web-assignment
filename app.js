const express=require('express');
const app=express();
const path=require('path');
const userModel = require('./models/user');


app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

app.get("/",(req,res)=>{

    res.render("index");
})


app.get("/read",async(req,res)=>{

    let users=await userModel.find();
    res.render("read",{users});



    // res.render("read");
})

app.get("/delete/:id",async(req,res)=>{

    let users=await userModel.findOneAndDelete({_id: req.params.id});

    res.redirect("/read");
    
})

app.get("/edit/:id", async (req, res) => {

    let user = await userModel.findById(req.params.id);

    res.render("edit", { user });

});


app.post("/update/:id", async (req, res) => {

    let { name, quantity, author, category, price } = req.body;

    await userModel.findByIdAndUpdate(req.params.id, {
        name,
        quantity,
        author,
        category,
        price
    });

    res.redirect("/read");

});




app.post("/create",async(req,res)=>{

    let {name,quantity,author,category,price}=req.body;

    let createdUser = await userModel.create({
            name:name,
            quantity:quantity,
            author:author,
            category:category,
            price:price

        });

        res.redirect("/read");


})


if (process.env.NODE_ENV !== 'production') {
    app.listen(3000, () => console.log('Server is running on port 3000'));
}

module.exports = app;
