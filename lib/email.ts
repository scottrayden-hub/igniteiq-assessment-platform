import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = process.env.EMAIL_FROM || "IgniteIQ <hello@igniteiq.com>";

// ── Send welcome email after signup ────────
export async function sendWelcomeEmail(to: string, name: string) {
  try {
    await resend.emails.send({
      from: FROM,
      to,
      subject: "Welcome to IgniteIQ — Your AI Readiness Assessment Awaits",
      html: welcomeEmailHtml(name),
    });
  } catch (error) {
    console.error("Failed to send welcome email:", error);
  }
}

// ── Send scorecard email after completion ──
export async function sendScorecardEmail(
  to: string,
  name: string,
  company: string,
  overallScore: number,
  readinessLevel: string,
  scorecardUrl: string
) {
  try {
    await resend.emails.send({
      from: FROM,
      to,
      subject: `Your AI Readiness Score: ${overallScore}/100 — ${readinessLevel}`,
      html: scorecardEmailHtml(name, company, overallScore, readinessLevel, scorecardUrl),
    });
  } catch (error) {
    console.error("Failed to send scorecard email:", error);
  }
}

// ── Send internal notification to IgniteIQ team ──
export async function sendInternalNotification(
  company: string,
  contact: string,
  email: string,
  overallScore: number,
  readinessLevel: string
) {
  const INTERNAL_EMAIL = "team@igniteiq.com"; // Change to your team email
  try {
    await resend.emails.send({
      from: FROM,
      to: INTERNAL_EMAIL,
      subject: `🔥 New Assessment Complete: ${company} — Score: ${overallScore}`,
      html: internalNotificationHtml(company, contact, email, overallScore, readinessLevel),
    });
  } catch (error) {
    console.error("Failed to send internal notification:", error);
  }
}

// ── Email Templates ────────────────────────

function welcomeEmailHtml(name: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:0; background-color:#FAF9F7; font-family:'Inter',Helvetica,Arial,sans-serif;">
  <div style="max-width:600px; margin:0 auto; padding:40px 24px;">
    
    <!-- Logo -->
    <div style="margin-bottom:32px;">
      <span style="font-size:24px; font-weight:700;">
        <span style="color:#1E293B;">Ignite</span><span style="color:#EF4444;">IQ</span>
      </span>
    </div>
    
    <!-- Hero -->
    <div style="background-color:#172033; border-radius:8px; padding:48px 32px; text-align:center; margin-bottom:32px;">
      <h1 style="color:#FFFFFF; font-size:28px; font-weight:700; margin:0 0 12px 0; letter-spacing:-0.02em;">
        Welcome to Ignite<span style="color:#EF4444;">IQ</span><span style="color:#EF4444;">.</span>
      </h1>
      <p style="color:rgba(255,255,255,0.6); font-size:16px; margin:0; line-height:1.6;">
        Your AI Readiness Assessment is ready to begin.
      </p>
    </div>
    
    <!-- Body -->
    <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:32px; margin-bottom:24px;">
      <p style="color:#1E293B; font-size:16px; line-height:1.7; margin:0 0 16px 0;">
        Hi ${name},
      </p>
      <p style="color:#64748B; font-size:15px; line-height:1.7; margin:0 0 16px 0;">
        Thanks for creating your IgniteIQ account. You're about to discover exactly how AI-ready your business is — and what it takes to get to the next level.
      </p>
      <p style="color:#64748B; font-size:15px; line-height:1.7; margin:0 0 24px 0;">
        The assessment takes about 10 minutes and covers three critical areas: People & Culture, Data & Systems, and AI Intelligence. When you're done, you'll get a personalized scorecard with actionable insights.
      </p>
      
      <!-- CTA -->
      <div style="text-align:center;">
        <a href="${process.env.NEXTAUTH_URL}/assessment"
           style="display:inline-block; background-color:#EF4444; color:#FFFFFF; font-weight:600; font-size:15px; padding:14px 32px; border-radius:6px; text-decoration:none;">
          Start Your Assessment →
        </a>
      </div>
    </div>
    
    <!-- Footer -->
    <p style="color:#94A3B8; font-size:13px; text-align:center; line-height:1.6;">
      IgniteIQ · Own Your Intelligence<br/>
      <a href="${process.env.NEXTAUTH_URL}" style="color:#3B82F6; text-decoration:none;">igniteiq.com</a>
    </p>
  </div>
</body>
</html>`;
}

function scorecardEmailHtml(
  name: string,
  company: string,
  score: number,
  level: string,
  url: string
): string {
  const levelColor =
    score >= 80 ? "#22C55E" : score >= 60 ? "#3B82F6" : score >= 40 ? "#F59E0B" : "#EF4444";

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:0; background-color:#FAF9F7; font-family:'Inter',Helvetica,Arial,sans-serif;">
  <div style="max-width:600px; margin:0 auto; padding:40px 24px;">
    
    <!-- Logo -->
    <div style="margin-bottom:32px;">
      <span style="font-size:24px; font-weight:700;">
        <span style="color:#1E293B;">Ignite</span><span style="color:#EF4444;">IQ</span>
      </span>
    </div>
    
    <!-- Score Hero -->
    <div style="background-color:#172033; border-radius:8px; padding:48px 32px; text-align:center; margin-bottom:32px;">
      <p style="color:rgba(255,255,255,0.5); font-size:13px; text-transform:uppercase; letter-spacing:0.15em; margin:0 0 16px 0;">
        AI Readiness Score
      </p>
      <div style="font-size:64px; font-weight:700; color:#FFFFFF; line-height:1; margin-bottom:12px;">
        ${score}
      </div>
      <div style="display:inline-block; padding:6px 16px; border-radius:9999px; background-color:${levelColor}22; color:${levelColor}; font-weight:600; font-size:14px;">
        ${level}
      </div>
    </div>
    
    <!-- Body -->
    <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:32px; margin-bottom:24px;">
      <p style="color:#1E293B; font-size:16px; line-height:1.7; margin:0 0 16px 0;">
        Hi ${name},
      </p>
      <p style="color:#64748B; font-size:15px; line-height:1.7; margin:0 0 16px 0;">
        Your AI Readiness Assessment for <strong>${company}</strong> is complete. Your full scorecard with pillar breakdowns and actionable insights is ready to view.
      </p>
      
      <!-- CTA -->
      <div style="text-align:center; margin-top:24px;">
        <a href="${url}"
           style="display:inline-block; background-color:#EF4444; color:#FFFFFF; font-weight:600; font-size:15px; padding:14px 32px; border-radius:6px; text-decoration:none;">
          View Full Scorecard →
        </a>
      </div>
    </div>
    
    <!-- Next Step -->
    <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:24px; text-align:center;">
      <p style="color:#1E293B; font-size:15px; font-weight:600; margin:0 0 8px 0;">
        Ready to go deeper?
      </p>
      <p style="color:#64748B; font-size:14px; margin:0 0 16px 0; line-height:1.6;">
        Schedule a 30-minute strategy call with an IgniteIQ AI strategist to walk through your results.
      </p>
      <a href="${process.env.CALENDLY_URL || process.env.NEXTAUTH_URL + '/contact'}"
         style="display:inline-block; background-color:#1E293B; color:#FFFFFF; font-weight:600; font-size:14px; padding:12px 24px; border-radius:6px; text-decoration:none;">
        Schedule Strategy Call
      </a>
    </div>
    
    <!-- Footer -->
    <p style="color:#94A3B8; font-size:13px; text-align:center; line-height:1.6; margin-top:24px;">
      IgniteIQ · Own Your Intelligence
    </p>
  </div>
</body>
</html>`;
}

function internalNotificationHtml(
  company: string,
  contact: string,
  email: string,
  score: number,
  level: string
): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:0; font-family:'Inter',Helvetica,Arial,sans-serif; background:#FAF9F7;">
  <div style="max-width:600px; margin:0 auto; padding:32px 24px;">
    <h2 style="color:#1E293B; margin:0 0 24px 0;">🔥 New Assessment Completed</h2>
    <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:24px;">
      <table style="width:100%; font-size:15px; color:#1E293B;">
        <tr><td style="padding:8px 0; color:#64748B; width:120px;">Company</td><td style="font-weight:600;">${company}</td></tr>
        <tr><td style="padding:8px 0; color:#64748B;">Contact</td><td>${contact}</td></tr>
        <tr><td style="padding:8px 0; color:#64748B;">Email</td><td><a href="mailto:${email}" style="color:#3B82F6;">${email}</a></td></tr>
        <tr><td style="padding:8px 0; color:#64748B;">Overall Score</td><td style="font-weight:700; font-size:24px;">${score}/100</td></tr>
        <tr><td style="padding:8px 0; color:#64748B;">Readiness</td><td style="font-weight:600;">${level}</td></tr>
      </table>
    </div>
    <p style="margin-top:20px;">
      <a href="${process.env.NEXTAUTH_URL}/dashboard" style="display:inline-block; background:#1E293B; color:#fff; padding:10px 20px; border-radius:6px; text-decoration:none; font-size:14px; font-weight:600;">
        View in Dashboard →
      </a>
    </p>
  </div>
</body>
</html>`;
}
