const express = require("express");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() =>{
    console.log("connection is successful");
}).catch( (err) => {
    console.log(err);
})
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
let allchat = [
    {
        from: "ajit",
    to:"abhi",
    msg: "send me ",
    created_at: new Date()
    },
    {from: "abhi",
    to:"ajit",
    msg: "what ",
    created_at: new Date()
},
{
    from: "Rohan",
    to:"prithvi",
    msg: "give me password ",
    created_at: new Date()
},

]
    

 Chat.insertMany(allchat);