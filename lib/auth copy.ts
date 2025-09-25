import { db } from "@/db/drizzle"; // your drizzle instance
import { betterAuth, email } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { schema } from "@/db/schema";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { Resend } from "resend";
import ForgotPasswordEmail from "@/components/emails/reset-password";
import VerificationEmail from "@/components/emails/verification-email";
const resend = new Resend(process.env.RESEND_API_KEY as string);

// setup better auth
export const auth = betterAuth({
  // sinkron db drizzle ke better auth
  database: drizzleAdapter(db, {
    provider: "pg", // or "mysql", "sqlite"
    schema,
  }),

  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }, request) => {
      const { data, error } = await resend.emails.send({
        from: "Rasyid Support <admin@support.rasyidabqarihasibuan.my.id>",
        to: user.email,
        subject: "Verify your email",
        react: VerificationEmail({
          userName: user.name,
          verificationUrl: url,
        }),
      });
      if (error) {
        console.error("gagal kirim email dengan resend, error:",{
          email: user.email,
          name: user.name,
          error,
        }); // or throw error;
      } else {
        console.log("berhasil kirim email dengan resend",{
          email: user.email,
          name: user.name,
          data,
        });
      }
    },
    // fitur kirim verifikasi email akan aktif setelah user mendaftarkan akun
    sendOnSignUp: true,
    // expire time per second
    expiresIn: 60 * 60 * 2,
  },

  // login dengan email dan password
  emailAndPassword: {
    // wajib verif email, tapi akan merepotkan user
    // requireEmailVerification: true,

    enabled: true,

    // send reset password email
    sendResetPassword: async ({ user, url, token }, request) => {
      const { data, error } = await resend.emails.send({
        from: "Rasyid Support <admin@support.rasyidabqarihasibuan.my.id>",
        to: user.email,
        subject: "Reset your password",
        react: ForgotPasswordEmail({
          username: user.name,
          resetUrl: url,
          userEmail: user.email,
        }),
      });

      if (error) {
        console.error("gagal kirim email dengan resend, error:", {
          email: user.email,
          name: user.name,
          error,
        }); // or throw error;
      } else {
        console.log("berhasil kirim email dengan resend", {
          email: user.email,
          name: user.name,
          data,
        });
      }
    },
  },
  socialProviders: {
    // github: {
    //   clientId: process.env.GITHUB_CLIENT_ID as string,
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    // },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [nextCookies()], // untuk mengembalikan non-login yg mengakses route member aplikasi
});
