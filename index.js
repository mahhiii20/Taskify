const express = require("express");
const app = express();
const port = 1010;
const path = require("path");
const { v4: uuidv4 } = require("uuid");

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")));

let info = [
    {
        id: uuidv4(),
        name :"GOOGLE",
        work :"software engineer",
    },
    {
        id: uuidv4(),
        name :"MICROSOFT",
        work :"db engineer",
    },
    {
        id: uuidv4(),
        name :"TATA",
        work :"product engineer",
    },
];

app.get("/insta",(req,res)=>{
    res.render("index.ejs");
})

app.get("/new", (req, res) => {
    res.render("update.ejs");
});


app.get("/",(req,res)=>{
    res.render("index.ejs",{info});
})

app.get("/edit/:id", (req, res) => {
    let { id } = req.params;

    let item = info.find((item) => item.id === id);

    res.render("new.ejs", { item });
});

app.post("/edit/:id", (req, res) => {
    let { id } = req.params;

    let item = info.find((item) => item.id === id);

    if (!item) {
        return res.send("Company not found");
    }

    item.name = req.body.name;
    item.work = req.body.work;

    res.redirect("/");
});

app.post("/delete/:id",(req,res)=>{
    let {id} = req.params;
    info = info.filter((item) => item.id !== id);
    res.redirect("/")
})


app.post("/new", (req, res) => {
    let { name, work } = req.body;

    let newItem = {
        id: uuidv4(),
        name: name,
        work: work
    };

    info.push(newItem);

    res.redirect("/");
});


app.listen(port,()=>{
    console.log(`successfull running ${port}`);
})