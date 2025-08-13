const mongoose=require('mongoose')

const feedbackSchema=new mongoose.Schema({
    name:String,
    email:String,
    rating:{type:number, required:true,min:1,max:5},
    Comment:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}
});

module.exports=mongoose.model('Feedback',feedbackSchema);