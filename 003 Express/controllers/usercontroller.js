import database from "../Db/database.js";

const users=database.users


//get all users
export const getAllUsers= (req, res) =>{
   return res.json(users)

}

//get user profile
export const getUserProfile= (req, res) => {
   //userid
   const {id} =req.params
   const user=users.find((p) => p.id=== Number(id))
   if(!user){
    return res.status(404).json({error:"User not found!"})
   }
   return res.json(user)
}


//get user by role
export const getUsersByRole = (req, res) => {
    const { role } = req.params
    const usersByRole = users.filter((u) => u.role === role)
    return res.json(usersByRole)
}

//add a new user
export const addUser = (req, res) => {
    const { fullname, email, role, is_active } = req.body ?? {}
    if (!fullname || !email || !role || is_active === undefined) {
        return res.status(400).json({ error: "All the fields are required!!!" })
    }

    const newUser = {
        id: Math.max(0, ...users.map((u) => u.id)) + 1,
        fullname,
        email,
        role,
        is_active
    }

    users.push(newUser)

    return res.status(201).json({
        message: "User was added successfully!!",
        users
    })
}


//update a user
export const updateUser = (req, res) => {
    const { id } = req.params
    const { newFullname, newEmail, newRole, is_active } = req.body ?? {}
    const user = users.find((u) => u.id === Number(id))

    if (!user) {
        return res.status(404).json({ error: "User not found!" })
    }

    if (newFullname) user.fullname = newFullname
    if (newEmail) user.email = newEmail
    if (newRole) user.role = newRole
    if (is_active !== undefined) user.is_active = is_active

    return res.json(users)
}

//delete a user
//delete a user
export const deleteUser = (req, res) => {
    const userId = Number(req.params.id)

    const userIndex = users.findIndex((user) => user.id === userId)

    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found!" })
    }

    const [deletedUser] = users.splice(userIndex, 1)

    return res.json({
        message: "User deleted successfully",
        user: deletedUser
    })
}
