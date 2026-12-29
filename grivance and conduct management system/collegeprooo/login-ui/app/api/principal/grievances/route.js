import dbConnect from '../../../../lib/dbConnect';
import Grievance from '../../../../models/Grievance';
import Student from '../../../../models/Student'; // Required for population and department filter
import Counsellor from '../../../../models/Counsellor'; // Required for population

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');

    let studentFilter = {};
    if (department && department !== 'All') {
      studentFilter.department = department;
    }

    let studentIds = [];
    if (Object.keys(studentFilter).length > 0) {
      const studentsInDepartment = await Student.find(studentFilter).select('_id');
      studentIds = studentsInDepartment.map(student => student._id);
    }

    let grievanceFilter = {};
    if (studentIds.length > 0 || (department && department === 'All')) {
        grievanceFilter.studentId = { $in: studentIds };
    } else if (department && department !== 'All') {
        // If a department is specified but no students are found, return no grievances
        return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
    }

    const grievances = await Grievance.find(grievanceFilter)
      .populate({ path: 'studentId', select: 'name registerNo department' })
      .populate({ path: 'counsellorId', select: 'name department' })
      .select('+documentPath') // Explicitly include documentPath field
      .sort({ createdAt: -1 });

    // Filter grievances where the associated student's department matches the filter, if department is applied
    const filteredGrievances = grievances.filter(grievance => {
      if (department && department !== 'All') {
        return grievance.studentId && grievance.studentId.department === department;
      }
      return true; // No department filter, include all
    });

    return new Response(JSON.stringify({ success: true, data: filteredGrievances }), { status: 200 });
  } catch (error) {
    console.error("Error fetching principal grievances:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
