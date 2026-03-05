import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-model.mjs';

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

function exerciseProperties(body) {
const nameTrue = typeof body.name === "string" && body.name !== "";
const repsTrue =  Number.isInteger(body.reps) && body.reps > 0;
const weightTrue = Number.isInteger(body.weight) && body.weight >= 0;
const unitTrue = ["kgs", "lbs", "miles"].includes(body.unit);
const dateTrue = body.date === undefined || isNaN(Date.parse(body.date)) === false;
return nameTrue && repsTrue && weightTrue && unitTrue && dateTrue;
}

app.post('/exercises', asyncHandler(async (req, res) => {
    if (exerciseProperties(req.body) ===  false) {
        return res.status(400).json({ Error: "Invalid request" });
    }
    const createdExercises = await exercises.create(req.body);
    res.type('application/json');
    res.status(201).json(createdExercises);
}));

app.get('/exercises', asyncHandler(async (req, res) => {
    const getObject = await exercises.getExercise();
    res.type('application/json');
    res.status(200).json(getObject);
}));

app.get('/exercises/:id', asyncHandler(async (req, res) => {
    const readObject = await exercises.getById(req.params.id); {
    if (readObject === false)
        return res.status(404).json({ Error: "Not found" });
    }
    res.type('application/json');
    res.status(200).json(readObject);
}));

app.put("/exercises/:id", asyncHandler(async (req, res) => {
    if (exerciseProperties(req.body) === false) {
        return res.status(400).json({ Error: "Invalid request" });
    }
    const updatedDocument = await exercises.updatedDocument(req.params.id, req.body);
    if (updatedDocument === false)
    return res.status(404).json({ Error: "Not found" });
    res.type('application/json');
    res.status(200).json(updatedDocument);
}));

app.delete("/exercises/:id", asyncHandler(async (req, res) => {
    const deletedExercise = await exercises.deleteById(req.params.id);
   if (deletedExercise === 0) {
        res.type('application/json');
        res.status(404).json({ Error: "Not found" });
    } else {
    res.status(204).send();
    }
}));

app.listen(PORT, async () => {
    await exercises.connect();
    console.log(`Server running on port ${PORT}`);
});


