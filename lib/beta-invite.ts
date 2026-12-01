import { BETA } from "@/lib/beta";
import { SITE } from "@/lib/site";

/**
 * The email a beta request gets: the TestFlight invite the founders approved and sent to the waitlist
 * on 1 December 2026. The rotating word only animates in some email apps; the rest show "bite it."
 */
export const INVITE_SUBJECT = "Your Forebytes TestFlight invite";
export const INVITE_SENDER = { name: "Hello from Forebytes", email: "hello@forebytes.com" };

const support = SITE.emails.support;

export function inviteText(): string {
  return `Hi,

Thank you for signing up to test Forebytes. You're one of the first people to try Forebytes, and that means a lot.

Here's what it does: Forebytes lets you see a restaurant dish before you order it. The map of Dublin is live, and right now I'm filling in the menus. That's where you come in. Every dish you add makes the app more useful for the next person, including you the next time you're deciding where to eat.

To get in:

Tap this link on your iPhone: ${BETA.testFlightUrl}
It'll ask you to install TestFlight first if you don't have it, then Forebytes.

What I'd love you to try:

1. Add 3 dishes from places you eat, with your own photo, the name and the price.
2. If you have an iPhone Pro, try scanning a dish in 3D. Move your phone slowly around the plate and watch it turn into a model you can place on the table.
3. Follow your friends on the app and share what you had.
4. Rate anything you eat, the dish itself, not just the restaurant.

Please be honest with me. If something is confusing, slow, broken or just annoying, tell me. That's the only way I can make it better for you. Use the feedback button in the app, send a screenshot through TestFlight, or just reply to this email.

When you've installed it, reply "I'm in" so I know it worked.

Thanks for being part of this from the start.

Ayomide

--
You're getting this because this address was signed up to test Forebytes at forebytes.com.
Not you, or changed your mind? Reply to this email or write to ${support} and we'll remove you.
Privacy policy: ${SITE.url}/privacy`;
}

export function inviteHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forebytes on TestFlight</title>
<style>
@keyframes fadeSlideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes popIn{0%{opacity:0;transform:scale(0.92)}70%{opacity:1;transform:scale(1.03)}100%{opacity:1;transform:scale(1)}}
@keyframes scrollWords{0%{transform:translateY(0)}15%{transform:translateY(0)}25%{transform:translateY(-32px)}40%{transform:translateY(-32px)}50%{transform:translateY(-64px)}65%{transform:translateY(-64px)}75%{transform:translateY(-96px)}90%{transform:translateY(-96px)}100%{transform:translateY(-128px)}}
.anim-1{animation:fadeSlideUp 0.5s ease-out 0.1s both}
.anim-2{animation:fadeSlideUp 0.5s ease-out 0.45s both}
.anim-3{animation:fadeSlideUp 0.5s ease-out 0.8s both}
.anim-4{animation:popIn 0.5s ease-out 1.15s both}
.word-scroll-track{animation:scrollWords 3.6s cubic-bezier(0.65,0,0.35,1) 1.6s infinite both}
</style></head>
<body style="margin:0;padding:24px;background:#ffffff;color:#1a1a1a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55">
<div style="max-width:520px;margin:0 auto">
<div class="anim-1" style="text-align:center;padding:12px 0 20px"><img src="https://bxcegfignxzbcbknnjrt.supabase.co/storage/v1/object/public/Forebytes%20Logo/logo.png" alt="Forebytes" width="52" height="52" style="display:inline-block;border:0;border-radius:12px"></div>
<p class="anim-2" style="margin:0;text-align:center;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:16px;line-height:20px;color:#A8998A">See it.</p>
<h1 class="anim-3" style="margin:4px 0 0 40px;text-align:center;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:32px;letter-spacing:-0.3px;color:#1F1813;font-weight:600;white-space:nowrap">Before you <span style="display:inline-block;overflow:hidden;height:32px;width:130px;vertical-align:top;text-align:left"><span class="word-scroll-track" style="display:block"><span style="display:block;height:32px;line-height:32px;color:#1F1813">bite it.</span><!--[if !mso]><!--><span style="display:block;height:32px;line-height:32px;color:#A67B4A">buy it.</span><span style="display:block;height:32px;line-height:32px;color:#C9A227">rate it.</span><span style="display:block;height:32px;line-height:32px;color:#4F7A4C">share it.</span><span style="display:block;height:32px;line-height:32px;color:#1F1813">bite it.</span><!--<![endif]--></span></span></h1>
<p class="anim-4" style="margin:10px 0 28px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:3px;color:#A67B4A;text-transform:uppercase">Forebytes</p>
<p style="margin:0 0 16px">Hi,</p>
<p style="margin:0 0 16px">Thank you for signing up to test Forebytes. You're one of the first people to try Forebytes, and that means a lot.</p>
<p style="margin:0 0 16px">Here's what it does: Forebytes lets you see a restaurant dish before you order it. The map of Dublin is live, and right now I'm filling in the menus. That's where you come in. Every dish you add makes the app more useful for the next person, including you the next time you're deciding where to eat.</p>
<p style="margin:0 0 16px">To get in:</p>
<p style="margin:0 0 16px">Tap this link on your iPhone: <a href="${BETA.testFlightUrl}" style="color:#9a582c;word-break:break-all">${BETA.testFlightUrl}</a><br>It'll ask you to install TestFlight first if you don't have it, then Forebytes.</p>
<p style="margin:0 0 16px">What I'd love you to try:</p>
<ol style="margin:0 0 16px;padding-left:22px"><li style="margin:0 0 8px">Add 3 dishes from places you eat, with your own photo, the name and the price.</li><li style="margin:0 0 8px">If you have an iPhone Pro, try scanning a dish in 3D. Move your phone slowly around the plate and watch it turn into a model you can place on the table.</li><li style="margin:0 0 8px">Follow your friends on the app and share what you had.</li><li style="margin:0 0 8px">Rate anything you eat, the dish itself, not just the restaurant.</li></ol>
<p style="margin:0 0 16px">Please be honest with me. If something is confusing, slow, broken or just annoying, tell me. That's the only way I can make it better for you. Use the feedback button in the app, send a screenshot through TestFlight, or just reply to this email.</p>
<p style="margin:0 0 16px">When you've installed it, reply "I'm in" so I know it worked.</p>
<p style="margin:0 0 16px">Thanks for being part of this from the start.</p>
<p style="margin:0 0 16px">Ayomide</p>
<hr style="border:0;border-top:1px solid #e5e5e5;margin:24px 0 16px">
<p style="margin:0;font-size:13px;color:#6b6b6b">You&rsquo;re getting this because this address was signed up to test Forebytes at forebytes.com. Not you, or changed your mind? Reply to this email or write to <a href="mailto:${support}" style="color:#6b6b6b">${support}</a> and we&rsquo;ll remove you. <a href="${SITE.url}/privacy" style="color:#6b6b6b">Privacy policy</a>.</p>
</div>
</body></html>`;
}
