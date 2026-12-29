import dbConnect from '../../../../lib/dbConnect';
import Student from '../../../../models/Student';
import ClassAdvisor from '../../../../models/ClassAdvisor'; // Import ClassAdvisor model

export async function POST(req) {
  await dbConnect();

  try {
    const {
      name,
      registerNo,
      year,
      dob,
      department,
      gender,
      classAdvisor: classAdvisorName, // Rename to avoid conflict with found object
      email,
      mobileNumber,
    } = await req.json();

    console.log("[API /register/student] Received formData:", { name, registerNo, year, dob, department, gender, classAdvisor: classAdvisorName, email, mobileNumber });

    // Basic validation
    if (!name || !registerNo || !year || !dob || !department || !gender || !classAdvisorName || !email || !mobileNumber) {
      console.log("[API /register/student] Validation failed: Missing required fields.");
      return new Response(JSON.stringify({ success: false, message: "Please provide all required fields." }), { status: 400 });
    }

    // Check if student with this email or registerNo already exists
    let studentExists = await Student.findOne({ $or: [{ email }, { registerNo }] });
    if (studentExists) {
      if (studentExists.email === email) {
        console.log("[API /register/student] Validation failed: Email already registered.", email);
        return new Response(JSON.stringify({ success: false, message: "Email already registered." }), { status: 400 });
      } else if (studentExists.registerNo === registerNo) {
        console.log("[API /register/student] Validation failed: Register number already exists.", registerNo);
        return new Response(JSON.stringify({ success: false, message: "Register number already exists." }), { status: 400 });
      }
    }

    // Find the ClassAdvisor by name to get their ID
    console.log("[API /register/student] Attempting to find Class Advisor with name:", classAdvisorName);
    const classAdvisor = await ClassAdvisor.findOne({ name: classAdvisorName });
    console.log("[API /register/student] Found Class Advisor:", classAdvisor);

    if (!classAdvisor) {
      console.log("[API /register/student] Validation failed: Class Advisor not found.", classAdvisorName);
      return new Response(JSON.stringify({ success: false, message: "Class Advisor not found." }), { status: 400 });
    }

    const studentData = {
      name,
      registerNo,
      year,
      dob,
      department,
      gender,
      classAdvisor: classAdvisor._id, // Store the ClassAdvisor's _id
      email,
      mobileNumber,
      isApproved: false, // Default to false for Class Advisor approval
    };

    console.log("[API /register/student] Attempting to create student with data:", studentData);
    const student = await Student.create(studentData);
    console.log("[API /register/student] Student created successfully:", student);

    return new Response(JSON.stringify({ success: true, data: student }), { status: 201 });
  } catch (error) {
    console.error("Student registration API error:", error); // Log full error object
    if (error.code === 11000) { // Duplicate key error
      return new Response(JSON.stringify({ success: false, message: "Duplicate entry. Email or Register Number might already exist." }), { status: 400 });
    }
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
