const express = require("express")
const { handleGetAllUsers, handleGetUserById, handleUpdateUserWithId, handleDeleteUserWithId, handleCreateUser } = require("../controllers/user")
const router = express.Router()

//Get All Users

router.route("/")
    .get(handleGetAllUsers)
    .post(handleCreateUser)


router.route("/:id")
    .get(handleGetUserById)
    .patch(handleUpdateUserWithId)
    .delete(handleDeleteUserWithId)

module.exports = router