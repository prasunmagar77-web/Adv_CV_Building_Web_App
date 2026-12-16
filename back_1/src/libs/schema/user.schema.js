const z = require("zod");

const UserSchema = z.object({
    name: z.string({error: "user name is required"}),
    email:z.string(),
    password: z.string(),
    image: z.string().optional(),
})

module.exports = UserSchema;
