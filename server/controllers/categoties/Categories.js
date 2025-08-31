// controllers/categoryController.js
const Category = require("../../models/Category");
const path = require("path");
const fs = require("fs");

// GET All
const getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Error fetching categories" });
  }
};

// GET by limit & pagination
const getCategoriesByLimit = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 3;
  const offset = (page - 1) * limit;

  try {
    const { rows, count } = await Category.findAndCountAll({
      limit,
      offset
    });
    res.json({
      products: rows,
      currentPage: page,
      totalPages: Math.ceil(count / limit)
    });
  } catch (err) {
    res.status(500).json({ error: "Error fetching categories" });
  }
};

// ADD
const addCategories = async (req, res) => {
  const { name } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!name) return res.status(400).json({ error: "Name is required" });

  try {
    const category = await Category.create({ name, image });
    res.status(201).json({ message: "Category added successfully", category });
  } catch (err) {
    res.status(500).json({ error: "Error adding category" });
  }
};

// DELETE
const deleteCategories = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    if (category.image) {
      const imagePath = path.join(__dirname, "../../../client/public/uploads/categoriesImage", category.image);
      fs.unlink(imagePath, () => {});
    }

    await category.destroy();
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting category" });
  }
};

// UPDATE
const updateCategories = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  const image = req.file ? req.file.filename : null;

  try {
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    // Old image delete
    if (image && category.image) {
      const oldImagePath = path.join(__dirname, "../../../client/public/uploads/categoriesImage", category.image);
      fs.unlink(oldImagePath, () => {});
    }

    category.name = name || category.name;
    if (image) category.image = image;

    await category.save();
    res.json({ message: "Category updated successfully", category });
  } catch (err) {
    res.status(500).json({ error: "Error updating category" });
  }
};


const getCategoriesById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id); // ✅ Sequelize ka method

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    return res.json(category); // ✅ Direct object return
  } catch (error) {
    console.error("Error fetching category by ID:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  getCategories,
  getCategoriesByLimit,
  addCategories,
  deleteCategories,
  updateCategories,
  getCategoriesById
};



// const db = require("../../db/Connection");
// const fs = require('fs');
// const path = require('path');
// const { getProducts } = require("../products/Products");

// const getCategories = (req, res) => {
//   db.query("SELECT * FROM categories", (err, result) => {
//     if (err) {
//       console.log(`Categories is not fetch !`, err);
//     } else {
//       res.send(result);
//     }
//   });
// };

// const getCategoriesByLimit = (req,res) =>{
//   const page = parseInt(req.query.page);
//   const limit = 3;
//   const offset = (page - 1) * limit;

//   const countQuery = "SELECT COUNT(*) AS total FROM categories";
//   const dataQuery = 'SELECT * FROM categories LIMIT ? OFFSET ?';

//   db.query(countQuery,(countErr,countResult)=>{
//     if (countErr) {
//       return res.status(500).json({ message : "Error geting total count"})
//     }
//     const total = countResult[0].total;
//     const totalPages = Math.ceil(total/limit);


//     db.query(dataQuery,[limit, offset],(dataErr,dataResult)=>{
//       if (dataErr) {
//         return res.status(500).json({message : "Error getting Categories"})
//       }
//       return res.json({
//         products : dataResult,
//         currentPage : page,
//         totalPages : totalPages

//       })
//     })
//   })
// }

// const addCategories = (req, res) => {
//   const { name } = req.body;
//   const image = req.file ? req.file.filename : null;

//   console.log(req.body);

//   if (!name) {
//     return res.status(400).json({ error: "Name and Status Are Require" });
//   }

//   const query = " INSERT INTO categories (name, image) VALUES (?, ?)";
//   const value = [name, image];

//   db.query(query, value, (err, result) => {
//     if (err) {
//       return res.status(400).json({ err: "Categories is not added....!" });
//     }
//     res
//       .status(200)
//       .json({ message: "Categories are added sucessfully....!", result });
//   });
// };



// const deleteCategories = (req, res) => {
//   const { id } = req.params;

//   // पहले image का नाम database से fetch करें
//   const selectQuery = "SELECT image FROM categories WHERE id = ?";
//   db.query(selectQuery, [id], (err, result) => {
//     if (err) {
//       console.error("Error fetching image for deletion:", err);
//       return res.status(500).json({ error: "Internal Server Error." });
//     }

//     if (result.length === 0) {
//       return res.status(404).json({ error: "Category not found." });
//     }

//     const imageName = result[0].image;
//     const imagePath = path.join(__dirname, "../../../client/public/uploads/categoriesImage", imageName);

//     // Uploads folder से image delete करें
//     fs.unlink(imagePath, (unlinkErr) => {
//       if (unlinkErr) {
//         console.error("Error deleting image file:", unlinkErr);
//         // Image delete न हो तो भी database से delete करेंगे
//       } else {
//         console.log("Image deleted from uploads folder:", imageName);
//       }

//       // अब database से category delete करें
//       const deleteQuery = "DELETE FROM categories WHERE id = ?";
//       db.query(deleteQuery, [id], (deleteErr, deleteResult) => {
//         if (deleteErr) {
//           console.error("Error deleting category:", deleteErr);
//           return res.status(500).json({ error: "Internal Server Error." });
//         }

//         res.status(200).json({ message: "Category and associated image deleted successfully!" });
//       });
//     });
//   });
// };

// const updateCategories = (req, res) => {
//   const { id } = req.params;
//   const { name } = req.body;
//   const image = req.file ? req.file.filename : null;

//   const selectQuery = "SELECT image FROM categories WHERE id = ?";
//   db.query(selectQuery, [id], (err, result) => {
//     if (err) {
//       console.error("Error fetching old image:", err);
//       return res.status(500).json({ error: "Internal Server Error." });
//     }

//     if (result.length === 0) {
//       return res.status(404).json({ error: "Category not found." });
//     }

//     const oldImageName = result[0].image;

//     // ✅ Safe check
//     if (image && oldImageName) {
//       const oldImagePath = path.join(__dirname, "../../../client/public/uploads/categoriesImage", oldImageName);

//       fs.unlink(oldImagePath, (unlinkErr) => {
//         if (unlinkErr) {
//           console.error("Error deleting old image file:", unlinkErr);
//         } else {
//           console.log("Old image deleted from uploads folder:", oldImageName);
//         }
//       });
//     }

//     // ✅ Update category in DB
//     let updateQuery, params;
//     if (image) {
//       updateQuery = "UPDATE categories SET name = ?, image = ? WHERE id = ?";
//       params = [name, image, id];
//     } else {
//       updateQuery = "UPDATE categories SET name = ? WHERE id = ?";
//       params = [name, id];
//     }

//     db.query(updateQuery, params, (updateErr, updateResult) => {
//       if (updateErr) {
//         console.error("Error updating category:", updateErr);
//         return res.status(500).json({ error: "Internal Server Error." });
//       }
//       res.status(200).json({ message: "Category updated successfully." });
//     });
//   });
// };


// const getCategoriesById = (req, res) => {
//   const { id } = req.params;
//   const query = "SELECT * FROM categories WHERE id = ?";

//   db.query(query, [id], (err, result) => {  // ✅ Correct order
//     if (err) {
//       return res.status(500).json({ error: "Internal Server Error" });
//     }
//     if (result.length === 0) {
//       return res.status(404).json({ error: "Category not found" });
//     }
//     return res.json(result[0]); // ✅ Return single object, not array
//   });
// };

// module.exports = {
//   getCategories,
//   addCategories,
//   deleteCategories,
//   updateCategories,
//   getCategoriesById,
//   getCategoriesByLimit
// };

//===========================================================================================


// const db = require("../../db/Connection");

// const getCategories = (req, res) => {
//   db.query("SELECT * FROM categories", (err, result) => {
//     if (err) {
//       console.log(`Categories could not be fetched!`, err);
//       return res.status(500).json({ error: "Internal Server Error" });
//     }
//     res.send(result);
//   });
// };

// const addCategories = (req, res) => {
//   const { name } = req.body;
//   const image = req.file ? req.file.filename : null;

//   if (!name) {
//     return res.status(400).json({ error: "Name is required" });
//   }

//   const query = "INSERT INTO categories (name, image) VALUES (?, ?)";
//   const value = [name, image];

//   db.query(query, value, (err, result) => {
//     if (err) {
//       console.log("Error adding category:", err);
//       return res.status(400).json({ error: "Category could not be added" });
//     }
//     res.status(200).json({ message: "Category added successfully", result });
//   });
// };

// const deleteCategories = (req, res) => {
//   const { id } = req.params;
//   const query = "DELETE FROM categories WHERE id = ?";

//   db.query(query, [id], (err, result) => {
//     if (err) {
//       console.log("Error deleting category:", err);
//       return res.status(500).json({ error: "Internal Server Error" });
//     }
//     res.status(200).json({ message: "Category deleted successfully" });
//   });
// };

// const updateCategories = (req, res) => {
//   const { id } = req.params;
//   const { name } = req.body;
//   const image = req.file ? req.file.filename : null;

//   // Build dynamic query to update only provided fields
//   let query = "UPDATE categories SET";
//   const fields = [];
//   const values = [];

//   if (name) {
//     fields.push("name = ?");
//     values.push(name);
//   }
//   if (image) {
//     fields.push("image = ?");
//     values.push(image);
//   }

//   if (fields.length === 0) {
//     return res.status(400).json({ error: "No fields provided to update" });
//   }

//   query += ` ${fields.join(", ")} WHERE id = ?`;
//   values.push(id);

//   db.query(query, values, (err, result) => {
//     if (err) {
//       console.log("Error updating category:", err);
//       return res.status(500).json({ error: "Category could not be updated" });
//     }
//     res.status(200).json({ message: "Category updated successfully", result });
//   });
// };

// const getCategoriesById = (req, res) => {
//   const { id } = req.params;
//   const query = "SELECT * FROM categories WHERE id = ?";

//   db.query(query, [id], (err, result) => {
//     if (err) {
//       console.log("Error fetching category:", err);
//       return res.status(500).json({ error: "Internal Server Error" });
//     }
//     if (result.length === 0) {
//       return res.status(404).json({ error: "Category not found" });
//     }
//     res.json(result[0]);
//   });
// };

// module.exports = {
//   getCategories,
//   addCategories,
//   deleteCategories,
//   updateCategories,
//   getCategoriesById,
// };