const express = require("express")
const users = require("./MOCK_DATA.json")
const fs = require("fs")

const { error } = require("console")
const app = express()
const PORT = 8000
const userRouter = require("./routes/user.js")
const { connectMongoDb } = require("./connection.js")
const { logRequestResponse } = require("./middlewares/index.js")

connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1")
  .then(() => console.log("Mongo Db Connected Saifur"))
  .catch((error) => console.log("Error connecting Mongo Db Saifur with error =>", error))


app.use(express.urlencoded({ extended: false }))

app.use(logRequestResponse("log.txt"))

// app.use((req, res, next) => {
//   // return res.end("End in middleware 2")
//   next()
// })


//Get All Users as Html - to be used in browser
// app.get("/users", async (req, res) => {
//     const allDbUsers = await User.find({})
//     const html = `
//   <ul style="
//     list-style:none;
//     padding:0;
//     margin:0;
//     max-width:500px;
//     font-family:Inter, Arial, sans-serif;
//   ">
//     ${allDbUsers
//             .map(
//                 (user, index) => `
//           <li style="
//             display:flex;
//             gap:12px;
//             align-items:flex-start;
//             padding:12px 14px;
//             margin-bottom:10px;
//             border:1px solid #e5e7eb;
//             border-radius:8px;
//             background:#ffffff;
//           ">
//             <div style="
//               min-width:28px;
//               height:28px;
//               border-radius:50%;
//               background:#2563eb;
//               color:#fff;
//               font-size:13px;
//               font-weight:600;
//               display:flex;
//               align-items:center;
//               justify-content:center;
//             ">
//               ${index + 1}
//             </div>

//             <div>
//               <div style="
//                 font-size:15px;
//                 font-weight:600;
//                 color:#111827;
//               ">
//                 ${user.firstName} ${user.lastName}
//               </div>

//               <div style="
//                 font-size:13px;
//                 color:#6b7280;
//               ">
//                 ${user.email}
//               </div>
//             </div>
//           </li>
//         `
//             )
//             .join("")}
//   </ul>
// `;
//     return res.send(html)
// })

app.use("/api/user", userRouter)

app.listen(PORT, () => {
  console.log("Server Started ")
})