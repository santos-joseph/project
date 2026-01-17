import Category from '../models/Category.js';
import { validateCategory } from '../utils/validations.js';

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ userId: req.user.id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { error, value } = validateCategory(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    const category = new Category({
      userId: req.user.id,
      ...value,
    });

    await category.save();

    return res.status(201).json({
      success: true,
      category,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { error, value } = validateCategory(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    let category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    if (category.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this category' });
    }

    category = await Category.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      category,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    if (category.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this category' });
    }

    await Category.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Category deleted',
    });
  } catch (error) {
    next(error);
  }
};
