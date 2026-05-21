const { Product} = require("../db");


const postProduct = async (name, description, image, category, ingredient, useTo) => {
  


    return await Product.create({name, description, image, category, ingredient, useTo });

};

module.exports = postProduct;