// scripts/createPrincipals.js
import mongoose from 'mongoose';
import dbConnect from '../lib/dbConnect.js';
import Principal from '../models/Principal.js';

async function createPrincipalAccounts() {
  await dbConnect();
  console.log('Connected to database for Principal seeding.');

  const principalsToCreate = [
    { name: 'Main Principal', email: 'principal@example.com', password: 'principalpass' },
  ];

  for (const principalData of principalsToCreate) {
    try {
      let existingPrincipal = await Principal.findOne({ email: principalData.email });
      if (existingPrincipal) {
        console.log(`Principal with email ${principalData.email} already exists. Skipping.`);
        continue;
      }

      const newPrincipal = await Principal.create({
        name: principalData.name,
        email: principalData.email,
        password: principalData.password,
      });
      console.log(`Created Principal: ${newPrincipal.name} (${newPrincipal.email})`);
    } catch (error) {
      console.error(`Error creating Principal ${principalData.email}:`, error);
    }
  }

  mongoose.connection.close();
  console.log('Database connection closed for Principal seeding.');
}

createPrincipalAccounts();
