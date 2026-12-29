import bcrypt from 'bcryptjs';
import crypto from 'crypto'; // Required for password generation

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;


    console.log('DEBUG: EmailJS Service ID:', EMAILJS_SERVICE_ID);
    console.log('DEBUG: EmailJS Template ID:', EMAILJS_TEMPLATE_ID);
    console.log('DEBUG: EmailJS Public Key:', EMAILJS_PUBLIC_KEY);

const generateRandomPassword = (length = 10) => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
};

export async function POST(req) {
  await dbConnect();

  try {
    const { classAdvisorId } = await req.json();

    if (!classAdvisorId) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor ID is required." }), { status: 400 });
    }

    const classAdvisor = await ClassAdvisor.findById(classAdvisorId);
    if (!classAdvisor) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor not found." }), { status: 404 });
    }

    if (classAdvisor.isApprovedByHOD) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor is already approved." }), { status: 400 });
    }

    const newPassword = generateRandomPassword();
    console.log("DEBUG: Generated plaintext password for Class Advisor:", newPassword); // DEBUG LOG
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    classAdvisor.password = hashedPassword;
    classAdvisor.isApprovedByHOD = true;
    await classAdvisor.save();

    const templateParams = {
      to_email: classAdvisor.email,
      message: newPassword,
    };
    

    try {
      const emailjsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: templateParams,
        }),
      });

      if (!emailjsResponse.ok) {
        console.error("EmailJS API error (response not ok):", await emailjsResponse.text());
      } else {
        console.log("Email sent successfully to Class Advisor:", classAdvisor.email);
      }
    } catch (fetchError) {
      console.error("Error sending email via EmailJS (fetch failed):", fetchError);
    }

    return new Response(JSON.stringify({ success: true, message: "Class Advisor approved successfully. Password generated and sent." }), { status: 200 });
  } catch (error) {
    console.error("Error approving Class Advisor:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
