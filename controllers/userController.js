const userModel = require("../models/userModel");
exports.getUsers = (req, res) => {
  userModel.getAllUsers((error, result) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    } else {
      return res.status(200).json(result);
    }
  });
};
exports.addUser = (req, res) => {
    const user = req.body;
    userModel.createUser(user, (error, result)=>{
        if(error){
            return res.status(500).json({ error: error.message });
        }else{
            return res.status(200).json(result);
        }
    });
};