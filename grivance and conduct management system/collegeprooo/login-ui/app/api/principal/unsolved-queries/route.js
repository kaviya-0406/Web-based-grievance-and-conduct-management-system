import dbConnect from '../../../../lib/dbConnect';
import Query from '../../../../models/Query';
import Student from '../../../../models/Student'; // Required for department filter

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');

    let filter = {
      status: { $in: ['Pending', 'In Progress'] },
    };

    if (department && department !== 'All') {
      const studentsInDepartment = await Student.find({ department: department }).select('_id');
      const studentIds = studentsInDepartment.map(student => student._id);
      
      if (studentIds.length === 0) {
        return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
      }
      
      filter.studentId = { $in: studentIds };
    }

    const unsolvedQueries = await Query.find(filter)
      .populate({ path: 'studentId', select: 'name registerNo email department' })
      .sort({ date: -1 });

    return new Response(JSON.stringify({ success: true, data: unsolvedQueries || [] }), { status: 200 });
  } catch (error) {
    console.error("Error fetching principal unsolved queries:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
