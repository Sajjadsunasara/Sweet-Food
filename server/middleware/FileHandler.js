const path = require("path");
const multer = require("multer");

const Storage = (folderName) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      cb(
        null,
        path.join(__dirname, `../../client/public/uploads/${folderName}`)
      );
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + "" + file.originalname);
    },
  });

const categoriesLocation = multer({ storage: Storage("categoriesImage") });
const productsLocation = multer({ storage: Storage("productsImage") });

module.exports = { productsLocation, categoriesLocation };
