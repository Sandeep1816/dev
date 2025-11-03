const adminAuth = (req,res,next)=>{
    //logic for authentication
    const token = "Sandeep"
    const isAdminAuthorized  = token === "sandeep";
    if(isAdminAuthorized){
        res.send("authentication successfull")
    }else{
        res.send("un-authorized access")
    }
}

module.exports = {adminAuth}