import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../../models/ClassAdvisor';
import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs'; // Import bcryptjs

// Helper function to generate a random password
const generateRandomPassword = (length = 10) => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
};

export async function POST(req) {
  await dbConnect();

  try {
    const { classAdvisorId, isApprovedByHOD } = await req.json();

    if (!classAdvisorId || typeof isApprovedByHOD === 'undefined') {
      return new Response(JSON.stringify({ success: false, message: 'Class Advisor ID and approval status are required.' }), { status: 400 });
    }

    if (!mongoose.Types.ObjectId.isValid(classAdvisorId)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid Class Advisor ID.' }), { status: 400 });
    }

    let updateData = { isApprovedByHOD };
    let classAdvisor = null;
    let generatedPassword = null;

    if (isApprovedByHOD) {
      generatedPassword = generateRandomPassword();
      // const salt = await bcrypt.genSalt(10);
      // const hashedPassword = await bcrypt.hash(generatedPassword, salt);
      const hashedPassword = generatedPassword; // Store as plaintext
      updateData.password = hashedPassword;

      classAdvisor = await ClassAdvisor.findByIdAndUpdate(
        classAdvisorId,
        updateData,
        { new: true, runValidators: true }
      );

      if (!classAdvisor) {
        return new Response(JSON.stringify({ success: false, message: 'Class Advisor not found.' }), { status: 404 });
      }

      // Send email to Class Advisor with generated password
      const templateParams = {
        // name: classAdvisor.name, // Matches {{name}} in template
        to_email: classAdvisor.email, // Matches {{to_email}} in template
        message: generatedPassword, // Matches {{message}} in template (for password)
        // email: classAdvisor.email, // For Reply To field in template
        // Add any other parameters your EmailJS template expects
      };

      // Assuming you have a specific template for Class Advisor approval
      try { // Added try-catch around fetch
        const emailjsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
            template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, // Ensure this is the correct template ID for CAs
            user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
            template_params: templateParams,
          }),
        });

        if (!emailjsResponse.ok) {
          console.error("EmailJS API error (response not ok):", await emailjsResponse.text());
          // You might want to throw an error here or handle it more gracefully if email sending is critical.
        } else {
          console.log("Email sent successfully to Class Advisor:", classAdvisor.email);
        }
      } catch (fetchError) { // Catch block for fetch error
        console.error("Error sending email via EmailJS (fetch failed):", fetchError);
        // Depending on criticality, you might want to return an error response here.
      }

    } else {
      // If rejecting, remove password for security
      updateData.password = undefined; // This will remove the field from the document
      classAdvisor = await ClassAdvisor.findByIdAndUpdate(
        classAdvisorId,
        updateData,
        { new: true, runValidators: true }
      );

      if (!classAdvisor) {
        return new Response(JSON.stringify({ success: false, message: 'Class Advisor not found.' }), { status: 404 });
      }
    }

    return new Response(JSON.stringify({ success: true, message: `Class Advisor ${isApprovedByHOD ? 'approved' : 'rejected'} successfully.`, data: classAdvisor }), { status: 200 });
  } catch (error) {
    console.error("Error updating Class Advisor approval status or sending email:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
