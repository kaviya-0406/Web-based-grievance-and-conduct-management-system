import dbConnect from '../../../lib/dbConnect';
import Student from '../../../models/Student';
import ClassAdvisor from '../../../models/ClassAdvisor';
import HOD from '../../../models/HOD';
import Counsellor from '../../../models/Counsellor';

export async function GET(req) {
  await dbConnect();

  try {
    const studentDepartments = await Student.distinct('department');
    const classAdvisorDepartments = await ClassAdvisor.distinct('department');
    const hodDepartments = await HOD.distinct('department');
    const counsellorDepartments = await Counsellor.distinct('department');

    const allDepartments = [
      ...studentDepartments,
      ...classAdvisorDepartments,
      ...hodDepartments,
      ...counsellorDepartments,
    ];

    const uniqueDepartments = [...new Set(allDepartments)].sort();

    return new Response(JSON.stringify({ success: true, data: uniqueDepartments }), { status: 200 });
  } catch (error) {
    console.error("Error fetching unique departments:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
