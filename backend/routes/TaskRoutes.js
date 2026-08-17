const express = require("express");

const {
    gettasks,
    gettaskById,
    createtask,
    updatetask,
    deletetask
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", gettasks);
router.get("/:id", gettaskById);
router.post("/", createtask);
router.put("/:id", updatetask);
router.delete("/:id", deletetask);

module.exports = router;