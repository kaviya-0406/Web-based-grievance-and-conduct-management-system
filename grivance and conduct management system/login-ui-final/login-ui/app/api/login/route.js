import dbConnect from '../../../lib/dbConnect';
import Student from '../../../models/Student';
import ClassAdvisor from '../../../models/ClassAdvisor';
import HOD from '../../../models/HOD';
import Counsellor from '../../../models/Counsellor';
import Principal from '../../../models/Principal'; // Import Principal model
// import bcrypt from 'bcryptjs'; // Removed bcrypt as per user request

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

    let user = null;
    let userType = null;

    // ================== Student ==================
    if (!user) {
      const student = await Student.findOne({ email });
      console.log('Login - Student found:', student);

      if (student) {
        if (!student.password) {
          console.log('Login - Student password not set.');
          return new Response(
            JSON.stringify({ success: false, message: 'Password not set for this student account.' }),
            { status: 400 }
          );
        }

        if (!student.isApproved) {
          console.log('Login - Student account not approved.');
          return new Response(
            JSON.stringify({
              success: false,
              message: 'Your account is awaiting approval.',
            }),
            { status: 403 }
          );
        }

        console.log('Login - Input password:', password);
        console.log('Login - Stored student password:', student.password);
        const isMatch = password === student.password;
        console.log('Login - Password comparison result:', isMatch);

        if (isMatch) {
          user = student;
          userType = 'student';
        }
      }
    }

    // ================== Class Advisor ==================
    if (!user) {
      const classAdvisor = await ClassAdvisor.findOne({ email });
      if (classAdvisor) {
        if (classAdvisor.password) {
          if (classAdvisor.isApprovedByHOD) {
            const isMatch = password === classAdvisor.password;
            if (isMatch) {
              user = classAdvisor;
              userType = 'classAdvisor';
            }
          } else {
            return new Response(
              JSON.stringify({
                success: false,
                message: 'Your account is awaiting HOD approval.',
              }),
              { status: 403 }
            );
          }
        }
      }
    }

    // ================== HOD ==================
    if (!user) {
      const hod = await HOD.findOne({ email });
      if (hod) {
        if (hod.password) {
          const isMatch = password === hod.password;
          if (isMatch) {
            user = hod;
            userType = 'hod';
          }
        }
      }
    }

    // ================== Counsellor ==================
    if (!user) {
      const counsellor = await Counsellor.findOne({ email });
      if (counsellor) {
        if (counsellor.password) {
          if (counsellor.isApproved) {
            const isMatch = password === counsellor.password; // Revert to plain text comparison
            if (isMatch) {
              user = counsellor;
              userType = 'counsellor';
            }
          } else {
            return new Response(
              JSON.stringify({
                success: false,
                message: 'Your account is awaiting approval.',
              }),
              { status: 403 }
            );
          }
        }
      }
    }

    // ================== Principal ==================
    if (!user) {
      const principal = await Principal.findOne({ email });
      if (principal) {
        const isMatch = password === principal.password;
        if (isMatch) {
          user = principal;
          userType = 'principal';
        }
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