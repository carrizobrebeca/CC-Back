const { Product } = require('../db');

const getProducts = async (name) => {
  let whereClause = {};

  if (name) {
    whereClause = {
      name: name
    };
  }

  const productsDb = await Product.findAll({
    where: whereClause
  });

  return productsDb;
};

module.exports = { getProducts };