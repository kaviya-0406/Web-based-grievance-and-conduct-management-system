// scripts/createHODs.js
import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs'; // Removed bcrypt import
import dbConnect from '../lib/dbConnect.js'; // Adjust path as needed
import HOD from '../models/HOD.js'; // Adjust path as needed

async function createHODAccounts() {
  await dbConnect();
  console.log('Connected to database.');

  const hodsToCreate = [
    { name: 'HOD IT', email: 'hod.it@example.com', password: 'passwordIT', department: 'IT' },
    { name: 'HOD EEE', email: 'hod.eee@example.com', password: 'passwordEEE', department: 'EEE' },
    { name: 'HOD ECE', email: 'hod.ece@example.com', password: 'passwordECE', department: 'ECE' },
    { name: 'HOD BME', email: 'hod.bme@example.com', password: 'passwordBME', department: 'BME' },
    { name: 'HOD MECH', email: 'hod.mech@example.com', password: 'passwordMECH', department: 'MECH' },
  ];

  for (const hodData of hodsToCreate) {
    try {
      let existingHOD = await HOD.findOne({ email: hodData.email });
      if (existingHOD) {
        console.log(`HOD with email ${hodData.email} already exists. Skipping.`);
        continue;
      }

      // const salt = await bcrypt.genSalt(10);
      // const hashedPassword = await bcrypt.hash(hodData.password, salt);
      const hashedPassword = hodData.password; // Store as plaintext

      const newHOD = await HOD.create({
        name: hodData.name,
        email: hodData.email,
        password: hashedPassword,
        department: hodData.department,
      });
      console.log(`Created HOD: ${newHOD.name} (${newHOD.email})`);
    } catch (error) {
      console.error(`Error creating HOD ${hodData.email}:`, error);
    }
  }

  mongoose.connection.close();
  console.log('Database connection closed.');
}

createHODAccounts();
