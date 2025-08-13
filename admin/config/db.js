const mongoose=require('mongoose');

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.connectionString);
        console.log('mongoDb connected');
    }catch(err){
        console.error('connection error:',err);
        process.exit(1);
    }
};

module.exports=mongoDB;