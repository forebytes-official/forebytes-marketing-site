/**
 * The December 2026 beta switch. While `open` is true the signup form invites people to test the app
 * and the email they get is the TestFlight invite. Set it to false to go back to the waitlist.
 */
const open: boolean = true;

export const BETA = {
  open,
  testFlightUrl: "https://testflight.apple.com/join/SptFa44t",
} as const;

/** Every piece of signup wording that differs between the beta and the waitlist. */
export const SIGNUP = open
  ? {
      cta: "Join the beta",
      navCta: "Join the beta",
      footerLink: "Beta testing",
      pitch: "We're in beta testing. Get your invite and try Forebytes on your iPhone.",
      submit: "Get my invite",
      pending: "Sending…",
      done: "Check your email for your TestFlight invite.",
      doneNote: "Not there? Look in spam. Signed up before? We won't send it again, so email hello@forebytes.com.",
    }
  : {
      cta: "Join the waitlist",
      navCta: "Get early access",
      footerLink: "Waitlist",
      pitch: "Be first in line when Forebytes lands in Dublin.",
      submit: "Join the waitlist",
      pending: "Joining…",
      done: "You're on the list. Talk soon.",
      doneNote: "",
    };
