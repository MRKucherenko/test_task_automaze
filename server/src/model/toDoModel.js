import { Schema, model } from "mongoose";
import Joi from 'joi';

const toDoSchema = Schema({
  title: {
    type: String,
    required: [true, 'Title is Required']
  },
  priority: {
    type: Number,
    required: [true, 'Priority is Required'],
    min: 1,
    max: 10
  },
  done: {
    type: Boolean,
    default: false
  }
},
  {
    versionKey: false,
    timestamps: true
  });

export const toDo = model('toDo', toDoSchema);

export const joiToDoSchema = Joi.object({
  title: Joi.string().required(),
  priority: Joi.number().min(1).max(10).required(),
  done: Joi.boolean()
});