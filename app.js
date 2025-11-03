const express = require('express')
const connectDB =require('./config/database')
const app = express()
const User = require('./models/user') 

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.post('/signup', async(req,res)=>{
    const user = new User(req.body)
   
    // const user = new User({
    //     firstName: "dhanu2",
    //     lastName:"Avala2",

    // });
    try{
            await user.save()
    res.send("Account created successfully")
    }catch(err){
        res.status(400).send("cant create user")
    }

})
app.get('/user', async(req,res)=>{
    const  userEmail = req.body.emailId

    try{
        const user = await User.find({emailId:userEmail})
        res.send(user)
    }catch(err){
        res.send('something went wrong')
    }

})

//If same documents are there it will return one old document

app.get('/use2', async(req,res)=>{
    const userEmail = req.body.emailId
    try{
        const user = await User.findOne({emailId:userEmail})
        if(!user){
            res.status(400).send('user not found')
        }else{
            res.send(user)
        }
    }catch(err){
        res.send('something went wrong')
    }
})
app.get('/feed', async(req,res)=>{
   try{
    const users = await User.find({})
    res.send(users)
   }catch(err){
    res.status(400).send("user not found")
   }
})

//delete
app.delete('/deleteuser', async(req,res)=>{
    const userId = req.body.userId
    try{
        // const user = await User.findByIdAndDelete({_id : userId})
        const user = await User.findByIdAndDelete( userId )
        res.send('user deleted successfully')
    }catch(err){
        res.send('something went wrong')
    }
})

//update
app.patch('/user', async(req,res)=>{
    const userId = req.body.userId
    try{
        const user = await User.findByIdAndUpdate({_id:userId},req.body)
        res.send("user updated successfully")
    }catch(err){
        res.status(400).send("user not found")
    }
})

connectDB()
.then(()=>{
    console.log("database connected successfully")

    app.listen(3000,()=>{
    console.log("server is listening port : 3000")
})
})
.catch((err)=>{
    console.log("db is not connected successfully")
})
