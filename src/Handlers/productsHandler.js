const { getProducts } = require("../Controllers/getProducts");
const postProduct = require("../Controllers/postProduct");

const getProductHandler = async (req, res) => {
  const { name } = req.query;

  try {
    const result = name
      ? await getProducts(name)
      : await getProducts();

    res.status(200).json(result);

  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};

 const postProductHandler = async (req, res)=>{
 const {name, description, image, category, ingredient, useTo } = req.body;
 try {
    const response = await postProduct(name, description, image, category, ingredient, useTo );
    res.status(200).json(response);
 } catch (error) {
    res.status(400).json({error: error.message});
 }  

}
 
module.exports= {
    getProductHandler,
  postProductHandler
}