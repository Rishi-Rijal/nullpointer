import app from "./app.js";

const port = process.env.PORT || 8000;

app.listen(port, (error)=>{
  if(error){
    console.log("[ERROR] whilEe listening to the port: ", error);
    process.exit(1);
  }
  console.log("[SUCCESS] server listening at port", port);
})