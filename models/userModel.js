const db = require("../config/db");

exports.getAllUsers = (callback) => {
  db.query("SELECT * FROM Users", (error, result) => {
    if (error) {
      console.log("Error fetching users:", error);
    } else {
      console.log("Users fetched successfully!");
    }
    callback(error, result);
  });
};

exports.createUser = (user, callback) => {
  db.query("INSERT INTO USERS SET ?", user, (error, result) => {
    if (error) {
      console.log("Error creating user:", error);
    } else {
      console.log("User created successfully!");
    }
    callback(error, result);
  });
};

exports.updateUser = (user, id, callback) => {
  db.query("UPDATE USERS SET ? WHERE ID = ?", [user, id], (error, result) => {
    if (error) {
      console.log("Error updating user:", error);
    } else {
      console.log("User updated successfully!");
    }
    callback(error, result);
  });
};
