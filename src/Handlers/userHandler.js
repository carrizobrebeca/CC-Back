const postUser = require("../Controllers/postUser");


const getUserHandler = (req, res) => {
    const { userName } = req.query;
    if(userName) res.status(200).send(`user : ${userName}`);
  res.status(200).send("aca estan todos los usuarios");
};
const postUserHandler = async (req, res) => {
  const { userName, password } = req.body;
  
  try {
    const response = await postUser(userName, password );
    res.status(200).json(response);
 } catch (error) {
    res.status(400).json({error: error.message});
 }  
};

module.exports = {
  getUserHandler,
  postUserHandler,
};