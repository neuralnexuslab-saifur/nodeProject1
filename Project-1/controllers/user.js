const User = require("../models/user.js")

async function handleGetAllUsers(req, res) {
    const allUsers = await User.find({})
    return res.status(200).json(allUsers)
}

async function handleGetUserById(req, res) {
    const user = await User.findById(req.params.id)
    return res.json(user);
}

async function handleUpdateUserWithId(req, res) {
    const body = req.body
    await User.findByIdAndUpdate(req.params.id, { lastName: body.last_name, firstName: body.first_name, email: body.email, gender: body.gender, jobTitle: body.job_title })
    return res.status(200).json({ status: "Success" })
}

async function handleDeleteUserWithId(req, res) {
    await User.findByIdAndDelete(req.params.id)
    return res.status(200).json({ status: "Success Deletion" })
}

async function handleCreateUser(req, res) {
    //Create user 
    const body = req.body
    if (!body ||
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.job_title
    ) {
        return res.status(400).json({ msg: "All fields are required" })
    }
    // users.push({ id: users.length + 1, ...body })
    // fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    //     return res.json({ status: "User created successfully with id ", id: users[users.length - 1].id })
    // })
    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title
    })
    console.log("result is ", result)
    return res.status(201).json({ msg: "Success" })
}

module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserWithId,
    handleDeleteUserWithId,
    handleCreateUser
}