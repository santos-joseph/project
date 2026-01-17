import mongoose from 'mongoose';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Transaction from '../models/Transaction.js';
import Goal from '../models/Goal.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    await User.deleteMany({});
    await Category.deleteMany({});
    await Transaction.deleteMany({});
    await Goal.deleteMany({});

    const defaultCategories = [
      { name: 'Food', type: 'expense', color: '#EF4444' },
      { name: 'Housing', type: 'expense', color: '#F97316' },
      { name: 'Transport', type: 'expense', color: '#FBBF24' },
      { name: 'Entertainment', type: 'expense', color: '#8B5CF6' },
      { name: 'Utilities', type: 'expense', color: '#06B6D4' },
      { name: 'Health', type: 'expense', color: '#EC4899' },
      { name: 'Salary', type: 'income', color: '#10B981' },
      { name: 'Freelance', type: 'income', color: '#3B82F6' },
      { name: 'Investments', type: 'income', color: '#6366F1' },
      { name: 'Other', type: 'both', color: '#64748B' },
    ];

    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      currency: 'USD',
      language: 'en',
      darkMode: false,
      enableExpected: true,
      enableAlerts: true,
    });

    console.log('User created:', user.email);

    const categories = await Category.create(
      defaultCategories.map((cat) => ({
        ...cat,
        userId: user._id,
        isDefault: true,
      }))
    );

    console.log('Default categories created:', categories.length);

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const sampleTransactions = [
      {
        userId: user._id,
        description: 'Monthly Salary',
        amount: 5000,
        type: 'income',
        categoryId: categories[6]._id,
        date: new Date(currentYear, currentMonth, 1),
        status: 'paid',
        nature: 'actual',
      },
      {
        userId: user._id,
        description: 'Grocery Shopping',
        amount: 150,
        type: 'expense',
        categoryId: categories[0]._id,
        date: new Date(currentYear, currentMonth, 5),
        status: 'paid',
        nature: 'actual',
      },
      {
        userId: user._id,
        description: 'Rent Payment',
        amount: 1200,
        type: 'expense',
        categoryId: categories[1]._id,
        date: new Date(currentYear, currentMonth, 1),
        status: 'paid',
        nature: 'actual',
      },
      {
        userId: user._id,
        description: 'Gas',
        amount: 60,
        type: 'expense',
        categoryId: categories[2]._id,
        date: new Date(currentYear, currentMonth, 10),
        status: 'paid',
        nature: 'actual',
      },
      {
        userId: user._id,
        description: 'Movie Night',
        amount: 30,
        type: 'expense',
        categoryId: categories[3]._id,
        date: new Date(currentYear, currentMonth, 15),
        status: 'paid',
        nature: 'actual',
      },
      {
        userId: user._id,
        description: 'Expected Freelance Income',
        amount: 800,
        type: 'income',
        categoryId: categories[7]._id,
        date: new Date(currentYear, currentMonth, 20),
        status: 'pending',
        nature: 'expected',
      },
      {
        userId: user._id,
        description: 'Electricity Bill',
        amount: 120,
        type: 'expense',
        categoryId: categories[4]._id,
        date: new Date(currentYear, currentMonth, 25),
        status: 'paid',
        nature: 'actual',
      },
    ];

    const transactions = await Transaction.create(sampleTransactions);
    console.log('Sample transactions created:', transactions.length);

    const sampleGoals = [
      {
        userId: user._id,
        name: 'Emergency Fund',
        targetAmount: 5000,
        currentAmount: 1500,
        deadline: new Date(currentYear + 1, 11, 31),
        color: '#10B981',
        status: 'active',
      },
      {
        userId: user._id,
        name: 'Vacation Fund',
        targetAmount: 3000,
        currentAmount: 800,
        deadline: new Date(currentYear, 6, 31),
        color: '#3B82F6',
        status: 'active',
      },
      {
        userId: user._id,
        name: 'New Car',
        targetAmount: 15000,
        currentAmount: 0,
        deadline: new Date(currentYear + 3, 11, 31),
        color: '#F97316',
        status: 'active',
      },
    ];

    const goals = await Goal.create(sampleGoals);
    console.log('Sample goals created:', goals.length);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
