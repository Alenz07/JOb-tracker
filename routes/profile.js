const express = require("express")
const router  = express.Router()
const profile = require("../controller/profile")
router.get("/fill",profile.checkData)
router.post("/update",profile.upProfile)
module.exports  = router