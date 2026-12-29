import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';
// import bcrypt from 'bcryptjs'; // No longer needed for initial registration

export async function POST(req) {
  await dbConnect();

  try {
    const { name, dob, gender, year, department, classAdvisor, email, mobileNumber } = await req.json();
    console.log("Received Class Advisor registration data:", { name, dob, gender, year, department, classAdvisor, email, mobileNumber });

    if (!name || !dob || !gender || !year || !department || !classAdvisor || !email || !mobileNumber) {
      console.log("Missing fields in Class Advisor registration.");
      return new Response(JSON.stringify({ success: false, message: 'Please enter all fields.' }), { status: 400 });
    }

    let existingClassAdvisor = await ClassAdvisor.findOne({ email });
    console.log("Checked for existing Class Advisor:", existingClassAdvisor);
    if (existingClassAdvisor) {
      return new Response(JSON.stringify({ success: false, message: 'Class Advisor already exists.' }), { status: 400 });
    }

    // Password will be generated and sent after HOD approval
    const newClassAdvisor = await ClassAdvisor.create({
      name,
      dob,
      gender,
      year,
      department,
      classAdvisor: department, // Using department as the classAdvisor assignment for the CA themselves
      email,
      mobileNumber,
      isApprovedByHOD: false, // Set to false by default for HOD approval
    });
    console.log("New Class Advisor created:", newClassAdvisor);

    return new Response(JSON.stringify({ success: true, message: 'Class Advisor registered successfully, awaiting HOD approval.' }), { status: 201 });
  } catch (error) {
    console.error("Registration error in API:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
