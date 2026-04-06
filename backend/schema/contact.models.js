const mongoose = require('mongoose')
const contactSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        index:true
    },
    subject:{
         type:String,
        required:true,
        minlength:[5, "subject must be at least 5 characters!"]
    },
    message:{
         type:String,
         required:true,
         minlength:[10, "message must be at least 10 characters!"]
    }

},{timestamps:true});

const Message = mongoose.model("Message", contactSchema )

module.exports = Message;