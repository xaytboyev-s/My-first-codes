const express = require('express');

const app = express();

const users = [
    { id: 1, name:"Ali", email:"ali@example.com"},
    {id: 2, name:"Vali", email:"vali@example.com"},
    {id: 3, name:"Guli", email:"vali@example.com"},
    {id: 4, name:"Noli", email:"vali@example.com"},
];

app.get("/users", (req, res) => {
    res.json({
        status:200,
        message:"User ma'lumotlari",
        data:users
    });
});

app.get('/user/:id', (req, res) => {

    for(let user of users) {
    if(users.id === 2){
        console.log(user)
    }
}


    res.json({
        status:200,
        message:"User ma'lumotlari",
        data:users[0]
    })
})

for(let user of users) {
    if(users)
}



app.listen(1000, () => {
    console.log("Server 1000-portda ishga tushdi")
});

