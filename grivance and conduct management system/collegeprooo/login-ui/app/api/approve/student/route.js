import dbConnect from '../../../../lib/dbConnect';
import Student from '../../../../models/Student';
import crypto from 'crypto';

// Function to generate a random password
const generateRandomPassword = () => {
  return crypto.randomBytes(8).toString('hex'); // 16 characters long
};

export async function POST(req) {
  await dbConnect();

  const { studentId, approvedByAdvisorId } = await req.json();

  try {
    const student = await Student.findById(studentId);

    if (!student) {
      return new Response(JSON.stringify({ success: false, message: 'Student not found.' }), { status: 404 });
    }

    if (student.isApproved) {
      return new Response(JSON.stringify({ success: false, message: 'Student already approved.' }), { status: 400 });
    }

    // Generate password
    const generatedPassword = generateRandomPassword();
    const hashedPassword = generatedPassword; // Store as plaintext

    student.password = hashedPassword;
    student.isApproved = true;
    // You might want to store approvedByAdvisorId here if needed
    await student.save();

    // Implement email sending to the student with generatedPassword
    const templateParams = {
      to_name: student.name, // Assuming your template has a {{to_name}} variable
      to_email: student.email, // Matches {{to_email}} in template
      message: `Your account has been approved. Your password is: ${generatedPassword}. Please log in and consider changing your password.`, // Matches {{message}} in template
    };

    try {
      const emailjsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, // Ensure this is the correct template ID for students
          user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
          template_params: templateParams,
        }),
      });

      if (!emailjsResponse.ok) {
        console.error("EmailJS API error (response not ok):", await emailjsResponse.text());
      } else {
        console.log("Email sent successfully to student:", student.email);
      }
    } catch (fetchError) {
      console.error("Error sending email via EmailJS (fetch failed):", fetchError);
    }

    return new Response(JSON.stringify({ success: true, message: 'Student approved successfully.', studentEmail: student.email }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
