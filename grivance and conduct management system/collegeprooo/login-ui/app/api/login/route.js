import dbConnect from '../../../lib/dbConnect';
import Student from '../../../models/Student';
import ClassAdvisor from '../../../models/ClassAdvisor';
import HOD from '../../../models/HOD';
import Counsellor from '../../../models/Counsellor';
import Principal from '../../../models/Principal'; // Import Principal model


export async function POST(req) {
  await dbConnect();

  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return new Response(
        JSON.stringify({ success: false, message: 'Please enter all fields.' }),
        { status: 400 }
      );
    }

    // Normalize email to lowercase for consistent querying
    const normalizedEmail = email.toLowerCase().trim();

    let user = null;
    let userType = null;

    // ================== Student ==================
    if (!user) {
      const student = await Student.findOne({ email: normalizedEmail });

      if (student) {
        if (!student.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this student account.' }),
            { status: 400 }
          );
        }

        if (!student.isApproved) {
          return new Response(
            JSON.stringify({
              success: false,
              message: 'Your account is awaiting approval.',
            }),
            { status: 403 }
          );
        }




        if (password !== student.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Invalid credentials.' }),
            { status: 400 }
          );
        }

        user = student;
        userType = 'student';
      }
    }

    // ================== Class Advisor ==================
    if (!user) {
      const classAdvisor = await ClassAdvisor.findOne({ email: normalizedEmail });
      if (classAdvisor) {
        if (!classAdvisor.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this account.' }),
            { status: 400 }
          );
        }

        if (!classAdvisor.isApprovedByHOD) {
          return new Response(
            JSON.stringify({
              success: false,
              message: 'Your account is awaiting HOD approval.',
            }),
            { status: 403 }
          );
        }




        if (password !== classAdvisor.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Invalid credentials.' }),
            { status: 400 }
          );
        }

        user = classAdvisor;
        userType = 'classAdvisor';
      }
    }

    // ================== HOD ==================
    if (!user) {
      const hod = await HOD.findOne({ email: normalizedEmail });
      if (hod) {
        if (!hod.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this account.' }),
            { status: 400 }
          );
        }




        if (password !== hod.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Invalid credentials.' }),
            { status: 400 }
          );
        }

        user = hod;
        userType = 'hod';
      }
    }

    // ================== Counsellor ==================
    if (!user) {
      const counsellor = await Counsellor.findOne({ email: normalizedEmail });
      if (counsellor) {
        if (!counsellor.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this account.' }),
            { status: 400 }
          );
        }

        if (!counsellor.isApproved) {
          return new Response(
            JSON.stringify({
              success: false,
              message: 'Your account is awaiting approval.',
            }),
            { status: 403 }
          );
        }




        if (password !== counsellor.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Invalid credentials.' }),
            { status: 400 }
          );
        }

        user = counsellor;
        userType = 'counsellor';
      }
    }

    // ================== Principal ==================
    if (!user) {
      const principal = await Principal.findOne({ email: normalizedEmail });
      if (principal) {
        if (!principal.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this account.' }),
            { status: 400 }
          );
        }




        if (password !== principal.password) {
          return new Response(
            JSON.stringify({ success: false, message: 'Invalid credentials.' }),
            { status: 400 }
          );
        }

        user = principal;
        userType = 'principal';
      }
    }

    // ================== Final Response ==================
    if (user && userType) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Logged in successfully',
          userId: user._id,
          userType,
          name: user.name,
        }),
        { status: 200 }
      );
    } else {
      return new Response(
        JSON.stringify({ success: false, message: 'Invalid credentials.' }),
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Unified login error:', error);
    return new Response(
      JSON.stringify({ success: false, message: error.message || 'An unexpected error occurred.' }),
      { status: 500 }
    );
  }
}