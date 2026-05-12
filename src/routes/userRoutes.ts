import {Router, Request, Response} from "express";
import { error } from "node:console";

const router = Router();

const users=[
    {id:1, name:"Jeff"},
    {id:2, name:"Joe"}
]

router.get("/users", (req:Request, res:Response) => {
    res.json({
        success:true,
        users
    })
})

router.get("/users/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: "User not found",
    });
  }
  res.json({
    success: true,
    user,
  });
});

router.post("/users", (req:Request, res:Response) => {
    const {name} = req.body;

    if(!name){
        return res.status(400).json({
            success: false,
            error: "Name is required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name
    }
    users.push(newUser);

    res.status(201).json({
      success: true,
      user: newUser,
    });
})

export default router;