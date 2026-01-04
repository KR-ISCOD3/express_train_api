import express from 'express';
import { create,findAll,findOne,update,remove } from '../controllers/laptop.controller.js';

const laptoproute = express.Router();


// Restful API routes for laptops

// CREATE
laptoproute.post('/', create);

// READ ALL
laptoproute.get('/', findAll);

// READ ONE
laptoproute.get('/:id', findOne);

// UPDATE
laptoproute.put('/:id', update);

// DELETE
laptoproute.delete('/:id', remove);

export default laptoproute;
