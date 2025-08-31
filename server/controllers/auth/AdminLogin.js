const db = require("../../db/Connection");
const jwt = require("jsonwebtoken");
require('dotenv').config()
const JWT_SECRET = process.env.JWT_SECRET


// const failedLoginAttempts = new Map();

  // const sanitizeInput = (input) => {
  //   if (typeof input !== "string") return "";
  //   const sanitised = input.trim();
  //   if(/<script.*?>.*?<\/script>/gi.test(sanitised)) {
  //     return null;
  //   }
  //   return sanitised;
  // }

const loginAdminUser = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const sql = "SELECT * FROM `users` WHERE email = ?";
    db.query(sql, [email], (err, results) => {
      if (err) {
        console.log("Database Query error:", err.message);
        return res.status(500).json({ message: "Server error" });
      }

      if (results.length === 0) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const user = results[0];
      const accessToken = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "30d" } // Access token expires in 30 days.
      );

      console.log("accessToken :",accessToken);
      // const user = results[0];
      console.log("Input password:", password);
      console.log("Stored password:", user.password);

      const isPasswordValid = password === user.password;

      if (isPasswordValid) {
        return res
          .status(200)
          .json({
            message: "Login successful",
            user: { id: user.id, username: user.username },
            accessToken,
          });
      } else {
        return res.status(401).json({ message: "Invalid email or password" });
      }
    });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  loginAdminUser,
};

// const db = require("../../db/Connection");

// const failedLoginAttempts = new Map();

// const sanitizeInput = (input) => {
//     if (typeof input !== "string") return "";
//     const sanitized = input.trim();
//     if (/<script.*?>.*?<\/script>/gi.test(sanitized)) {
//         return null; // reject if script tag found
//     }
//     return sanitized;
// };

// const loginAdminUser = (req, res) => {
//     try {
//         let { email, password } = req.body;

//         email = sanitizeInput(email);
//         password = sanitizeInput(password);

//         if (!email || !password) {
//             return res.status(400).json({ message: "Invalid or unsafe input detected." });
//         }

//         // Identify user by email for attempt tracking
//         const attempts = failedLoginAttempts.get(email) || { count: 0, lockUntil: null };
//         const now = Date.now();

//         if (attempts.lockUntil && now < attempts.lockUntil) {
//             const waitMinutes = Math.ceil((attempts.lockUntil - now) / 60000);
//             return res.status(429).json({ message: `Too many attempts. Try again after ${waitMinutes} minutes.` });

//         }

//         const sql = "SELECT * FROM `users` WHERE email = ?";
//         db.query(sql, [email], (err, results) => {
//             if (err) {
//                 console.log("Database Query error:", err.message);
//                 return res.status(500).json({ message: "Server error" });
//             }

//             if (results.length === 0 || password !== results[0].password) {
//                 attempts.count += 1;
//                 if (attempts.count >= 3) {
//                     attempts.lockUntil = now + 1 * 60 * 1000; // 20 min block
//                     attempts.count = 0;
//                 }
//                 failedLoginAttempts.set(email, attempts);
//                 return res.status(401).json({ message: "Invalid email or password." });
//             }

//             // Success: reset attempt count
//             failedLoginAttempts.delete(email);
//             return res.status(200).json({ message: "Login successful" });
//         });
//     } catch (error) {
//         console.log("Error:", error.message);
//         return res.status(500).json({ message: "Internal server error" });
//     }
// };

// module.exports = {
//     loginAdminUser,
// };
