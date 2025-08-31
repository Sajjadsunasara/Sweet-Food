const db = require("../../db/Connection");
const fs = require("fs");
const path = require("path");

const getProducts = (req, res) => {
  const query = "SELECT * FROM products";
  db.query(query, (err, result) => {
    if (err) {
      return res.status(500);
    }
    return res.json(result);
  });
};

const getProductsByLimit = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 4;
  const offset = (page - 1) * limit;

  const countQuery = "SELECT COUNT(*) AS total FROM products";
  const dataQuery = "SELECT * FROM products LIMIT ? OFFSET ?";

  db.query(countQuery, (countErr, countResult) => {
    if (countErr) {
      return res
        .status(500)
        .json({ message: "Error getting total count", error: countErr });
    }
    const total = countResult[0].total;
    const totalPages = Math.ceil(total / limit);

    db.query(dataQuery, [limit, offset], (dataErr, dataResult) => {
      if (dataErr) {
        return res
          .status(500)
          .json({ message: "Error getting products", error: dataErr });
      }
      return res.json({
        products: dataResult,
        currentPage: page,
        totalPages: totalPages,
      });
    });
  });
};

const addProduct = (req, res) => {
  const { name, price, stock, description, category_id } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!name || !price || !stock || !category_id || !image) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const query = `
    INSERT INTO products (name, image, category_id, price, stock, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const values = [name, image, category_id, price, stock, description];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Error adding product:", err);
      return res.status(500).json({ error: "Failed to add product." });
    }
    return res
      .status(201)
      .json({ message: "Product added successfully.", result });
  });
};

const deleteProducts = (req, res) => {
  const { id } = req.params;

  const imageQuery = "SELECT image FROM products WHERE id = ?";
  db.query(imageQuery, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Internal Server Error..!" });
    }

    if (result.length === 0) {
      // ✅ Fixed spelling
      return res.status(404).json({ error: "Product not found..!" });
    }

    const imageName = result[0].image;
    const imagePath = path.join(
      __dirname,
      "../../../client/public/uploads/productsImage", // ✅ confirm folder path
      imageName
    );

    fs.unlink(imagePath, (unlinkErr) => {
      if (unlinkErr) {
        console.error("Error deleting image file:", unlinkErr);
        // We can continue to delete product even if image not found
      } else {
        console.log("Image deleted from uploads folder:", imageName);
      }

      const deleteQuery = "DELETE FROM products WHERE id = ?"; // ✅ Fixed query
      db.query(deleteQuery, [id], (deleteErr, deleteResult) => {
        if (deleteErr) {
          console.error("Error deleting product:", deleteErr);
          return res.status(500).json({ error: "Internal Server Error." });
        } else {
          return res.status(200).json({
            message: "Product Deleted Successfully..!",
            result: deleteResult,
          });
        }
      });
    });
  });
};

const getProductsById = (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM products WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("error fetching products by id :", err);
      return res.status(500).json({ error: "Internal Server Error." });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "product not found." });
    }
    return res.status(200).json(result[0]);
  });
};

// const UpdateProduct = (req, res) => {
//   const { id } = req.params;
//   const { name, price, stock, description, category_id } = req.body;
//   const image = req.file ? req.file.filename : null;
//   if (!name || !price || !stock || !category_id) {
//     return res.status(400).json({ error: "All fields are required." });
//   }
//   const query = `
//     update products set name = ?, image = ?, category_id = ?, price = ?, stock = ?, description = ? where id = ?
//   `;
//   const values = [name, image, category_id, price, stock, description, id];
//   db.query(query, values, (err, result) => {
//     if (err) {
//       console.error("Error updating product : ", err);
//       return res.status(500).json({ error: "Failed to update product." });
//     }
//     return res
//       .status(200)
//       .json({ message: "Product updated successfully.", result });
//   });
// };

const UpdateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, stock, description, category_id } = req.body;


  if (!name || !price || !stock || !category_id) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const getOldImageQuery = "SELECT image FROM products WHERE id = ?";
  db.query(getOldImageQuery, [id], (err, result) => {
    if (err) {
      console.error("Error fetching old image:", err);
      return res.status(500).json({ error: "Internal server error." });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Product not found." });
    }
    const oldImage = result[0]?.image;
    const newImage = req.file ? req.file.filename : oldImage;

    const updateQuery = `
      UPDATE products
       SET name = ?, image =?, category_id = ?, price = ?, stock = ?, description = ?
       WHERE id = ?`;
    const values = [name, newImage, category_id, price, stock, description, id];

    db.query(updateQuery, values, (updateErr, updateResult) => {
      if (updateErr) {
        console.error("Error updating product:", updateErr);
        return res.status(500).json({ error: "Failed to update product." });
      }
      if (req.file && oldImage) {
        const oldImagePath = path.join(
          __dirname,
          "../../../client/public/uploads/productsImage",
          oldImage
        );
        fs.unlink(oldImagePath, (unlinkErr) => {
          if (unlinkErr) {
            console.error("Error deleting old image file:", unlinkErr);
          } else {
            console.log("Old image deleted successfully:", oldImage);
          }
        });
      }
     return res.status(200).json({
        message: "Product updated successfully.",
        result: updateResult,
      });
    });
  });
};

const getProductsByCategory = (req, res) => {
  const {category_id } = req.params;
  const query = "SELECT * FROM products WHERE  category_id = ?";
  db.query(query, [category_id], (err, result) => {
    if (err) {
      console.error("error fetching products by category :", err);
      return res.status(500).json({ error: "Internal Server Error."})
    }
    return res.status(200).json(result);
  })
}

module.exports = {
  getProducts,
  addProduct,
  UpdateProduct,
  deleteProducts,
  getProductsByLimit,
  getProductsById,
  getProductsByCategory
};
