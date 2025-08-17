// const express = require("express");
// const router = express.Router();
// const {
//   createProduct,
//   getProducts,
//   getProductById,
//   deleteProduct,
// } = require("../controllers/productController");

// router.post("/", createProduct);       // Create new product
// router.get("/", getProducts);          // Get all products
// router.get("/:id", getProductById);    // Get single product
// router.delete("/:id", deleteProduct);  // Delete product

// module.exports = router;







const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  deleteProduct,
  updateProduct, // ✅ Add this
} = require("../controllers/productController");

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct); // ✅ This enables update

module.exports = router;

