// Get the mongoose object
import mongoose from "mongoose";
import 'dotenv/config';

let connection = undefined;

/**
 * This function connects to the MongoDB server.
 */

async function connect() {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
    connection = mongoose.connection;
    console.log("Successfully connected to MongoDB using Mongoose!");
  } catch (err) {
    console.error(err);
    throw Error(`Could not connect to MongoDB ${err.message}`)
  }
}

const exerciseSchema = mongoose.Schema({
  name: { type: String, required: true },
  reps: { type: Number, required: true },
  weight: { type: Number, required: true },
  unit: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const Exercise = mongoose.model("exercises", exerciseSchema);

async function create(data) {
  const newExercise = new Exercise(data);
  return await newExercise.save();
}

async function getExercise() {
  return await Exercise.find({});
}

async function getById(id) {
  return await Exercise.findById(id);
}

async function update(id, data) {
  return await Exercise.findOneAndUpdate({ _id: id }, { $set: data }, { new: true });
}

async function deleteById(id) {
  const deleted = await Exercise.deleteOne({ _id: id });
  return deleted.deletedCount;
}

async function updatedDocument (id, updatedDoc) {
  return await Exercise.findByIdAndUpdate(id, updatedDoc, { new: true });
}

export { connect, create, getExercise, getById, update, deleteById, updatedDocument };