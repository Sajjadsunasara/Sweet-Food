const express = require("express");
const router = express.Router();

const adminlogin = require("../../controllers/auth/AdminLogin");

router.post("/adminlogin",adminlogin.loginAdminUser);

module.exports=router;