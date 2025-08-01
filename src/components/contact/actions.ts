
'use server';

import { z } from 'zod';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Resend } from 'resend';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Robust Firebase initialization for Server Actions
function getFirebaseApp() {
  if (getApps().length > 0) {
    return getApp();
  }
  return initializeApp(firebaseConfig);
}

const formSchema = z.object({
  fullName: z.string(),
  phoneNumber: z.string(),
  message: z.string(),
});

type ContactFormData = z.infer<typeof formSchema>;

export async function sendContactMessage(formData: ContactFormData): Promise<{ success: boolean, error?: string }> {
  try {
    const validatedData = formSchema.parse(formData);
    
    // Initialize services within the function
    const app = getFirebaseApp();
    const db = getFirestore(app);

    // Step 1: Save to Firestore.
    await addDoc(collection(db, "contacts"), {
      fullName: validatedData.fullName,
      phoneNumber: validatedData.phoneNumber,
      message: validatedData.message,
      timestamp: serverTimestamp()
    });

    // Step 2: Try to send email notification.
    try {
      if (process.env.RESEND_API_KEY) {
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'Contact Form <onboarding@resend.dev>',
          to: 'tpcsahara@gmail.com',
          subject: `رسالة جديدة من ${validatedData.fullName}`,
          html: `
            <h1>رسالة جديدة من موقع TPC SAHARA</h1>
            <p><strong>الاسم الكامل:</strong> ${validatedData.fullName}</p>
            <p><strong>رقم الهاتف:</strong> ${validatedData.phoneNumber}</p>
            <hr>
            <p><strong>الرسالة:</strong></p>
            <p>${validatedData.message}</p>
          `
        });
      }
    } catch (emailError) {
      console.error('Failed to send contact email, but message was saved to DB:', emailError);
    }
    
    return { success: true };

  } catch (error: any) {
    console.error('CRITICAL: Error in sendContactMessage:', error);
    // This is a robust way to get an error message, which prevents the function from crashing.
    const errorMessage = error instanceof Error ? error.message : String(error);
    return { success: false, error: errorMessage };
  }
}
