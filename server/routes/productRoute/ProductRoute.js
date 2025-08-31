const express = require("express");
const router = express.Router();

const product = require("../../controllers/products/Products");
const { productsLocation } = require("../../middleware/FileHandler");

router.get("/getProductsByLimit", product.getProductsByLimit);
router.get("/products", product.getProducts);
router.post(
  "/addproducts",
  productsLocation.single("image"),
  product.addProduct
);
router.delete("/deleteproducts/:id", product.deleteProducts);
router.get("/getproductsById/:id", product.getProductsById);
router.put(
  "/updateproducts/:id",
  productsLocation.single("image"),
  product.UpdateProduct
);

router.get("/getProductsByCategory/:category_id", product.getProductsByCategory);

module.exports = router;
