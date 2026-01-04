import {createLaptop, findAllLaptops, findLaptopById, updateLaptop, deleteLaptop,} from '../models/laptop.model.js';

/**
 * CREATE
 */
export const create = async (req, res) => {
  try {
  
    /**
     * 
     *  Don't trust client side
     *  Validation data from client side
     * 
     */
    const {name, brand_id, price, description, image} = req.body;

    if(!name || !brand_id || !price || !description || !image) {
      return res.status(400).json({
        message: 'All fields are required',
      });
    }

    const result = await createLaptop({ name, brand_id, price, description, image});

    res.status(201).json({
      message: 'Laptop created successfully',
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * READ ALL
 */
export const findAll = async (req, res) => {
  try {
    const laptops = await findAllLaptops();
    res.json(laptops);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * READ ONE
 */
export const findOne = async (req, res) => {
  try {
    const laptop = await findLaptopById(req.params.id);

    if (!laptop) {
      return res.status(404).json({
        message: 'Laptop not found',
      });
    }

    res.json(laptop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * UPDATE
 */
export const update = async (req, res) => {
  try {
    const result = await updateLaptop(req.params.id, req.body);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Laptop not found',
      });
    }

    res.json({ message: 'Laptop updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * DELETE
 */
export const remove = async (req, res) => {
  try {
    const result = await deleteLaptop(req.params.id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Laptop not found',
      });
    }

    res.json({ message: 'Laptop deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
