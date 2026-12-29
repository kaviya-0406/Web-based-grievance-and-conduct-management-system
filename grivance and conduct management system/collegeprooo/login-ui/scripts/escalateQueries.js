import dbConnect from '../lib/dbConnect';
import Query from '../models/Query';

async function escalateQueries() {
  await dbConnect();

  console.log('Starting query escalation process...');

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  try {
    const overdueQueries = await Query.find({
      category: 'Emergency',
      emergencyRecipient: 'Counsellor',
      status: { $in: ['Pending', 'In Progress'] },
      date: { $lte: sevenDaysAgo },
      'emergencyRecipient': { $nin: ['HOD'] } // Only escalate if HOD is not already a recipient
    });

    if (overdueQueries.length === 0) {
      console.log('No overdue queries to escalate.');
      return;
    }

    console.log(`Found ${overdueQueries.length} overdue queries to escalate.`);

    for (const query of overdueQueries) {
      query.emergencyRecipient.push('HOD');
      await query.save();
      console.log(`Escalated query ${query._id} to HOD.`);
    }

    console.log('Query escalation process completed.');
  } catch (error) {
    console.error('Error during query escalation:', error);
  } finally {
    // In a real application, you might want to disconnect or handle process exit
    // mongoose.connection.close(); // Only if this script is meant to run and exit immediately
  }
}

escalateQueries();
