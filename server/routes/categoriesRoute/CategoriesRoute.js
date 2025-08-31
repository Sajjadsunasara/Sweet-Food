const express = require("express");
const router = express.Router();

const categories = require("../../controllers/categoties/Categories");
const { categoriesLocation } = require("../../middleware/FileHandler");


router.get("/categories", categories.getCategories);
router.get("/getCategoriesByLimit", categories.getCategoriesByLimit);
router.post("/addcategories", categoriesLocation.single("image"), categories.addCategories);
router.delete("/deletecategories/:id", categories.deleteCategories);
router.put("/updatecategories/:id",categoriesLocation.single("image"),categories.updateCategories);
router.get("/getcategoriesbyid/:id", categories.getCategoriesById);


module.exports = router;
