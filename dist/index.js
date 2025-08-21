import { PrismaClient } from '@prisma/client';
import express from 'express';
const app = express();
app.use(express.json());
const prisma = new PrismaClient();
app.get('/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        if (users) {
            res.status(200).json({ users: users });
        }
    }
    catch (error) {
        res.status(201).send("no users found");
    }
});
app.post('/users', async (req, res) => {
    const { name, age } = req.body;
    if (!name || !age) {
        res.status(400).json({ msg: "Fields can't be empty" });
    }
    try {
        await prisma.user.create({
            data: {
                name: name,
                age: age
            }
        });
        res.status(200).send("user entered in database");
    }
    catch (error) {
        res.status(400).json({ msg: "Error with db" });
    }
});
app.listen(3000);
//# sourceMappingURL=index.js.map