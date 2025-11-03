// app.use('/admin', (req,res,next)=>{
//     const token = "Sandeep@213";
//     const isAdminAuthorized = token === "Sandeep@213";
//     if(isAdminAuthorized){
//         res.send("welcome to admin dashboard");
//     }else{
//         next()
//     }
// })
// app.get('/admin/getAllData', (req,res,next)=>{
//     res.send("All data haas been sent successfully")
// })