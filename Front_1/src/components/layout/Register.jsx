import { useEffect, useRef, useState } from "react";

const RULES = [
   { id: "length", words: "At least 8 characters", test: (v) => v.length >= 8 },
   { id: "number", words: "A number", test: (v) => /\d/.test(v) },
   { id: "letter", words: "A letter", test: (v) => /[a-z]/i.test(v) },
];
const EMAIL_HINT = "We'll send a link to confirm it's you.";
const emailProblem = (input) => (input.validity.valueMissing ? "Enter your email address." : input.validity.valid ? "" : "Enter an email like maya@northwind.com.");

export default function Register() {
   const [shown, setShown] = useState(false);
   const [password, setPassword] = useState("");
   // tried: a submit was stopped by a weak password, so the missing rules turn red
   const [tried, setTried] = useState(false);
   const [nameError, setNameError] = useState(false);
   const [emailError, setEmailError] = useState("");
   // idle, busy (creating the account) or done (check your email)
   const [status, setStatus] = useState("idle");
   const [address, setAddress] = useState("maya@northwind.com");
   const [left, setLeft] = useState(30);
   const [note, setNote] = useState("");
   const emailRef = useRef(null);
   const doneTitleRef = useRef(null);
   const focusing = useRef(false);
   const returning = useRef(false);
   const timer = useRef(null);
   useEffect(() => () => clearTimeout(timer.current), []);
   useEffect(() => {
      if (status === "done") doneTitleRef.current?.focus();
      if (status === "idle" && returning.current) {
         returning.current = false;
         emailRef.current?.focus();
         emailRef.current?.select();
      }
   }, [status]);
   // The link can be sent again 30 seconds after the last one.
   useEffect(() => {
      if (status !== "done" || left <= 0) return undefined;
      const tick = setTimeout(() => setLeft(left - 1), 1000);
      return () => clearTimeout(tick);
   }, [status, left]);

   const allMet = RULES.every((rule) => rule.test(password));
   const busy = status === "busy";

   // Native validation stays on: each invalid field says what is wrong in place of the browser's
   // bubble, and the first one takes focus.
   const onInvalid = (field) => (event) => {
      event.preventDefault();
      if (field === "name") setNameError(true);
      if (field === "email") setEmailError(emailProblem(event.target));
      if (field === "password") setTried(true);
      if (!focusing.current) {
         focusing.current = true;
         event.target.focus();
         setTimeout(() => { focusing.current = false; }, 0);
      }
   };
   const create = (event) => {
      event.preventDefault();
      const email = emailRef.current.value;
      setStatus("busy");
      timer.current = setTimeout(() => {
         setAddress(email);
         setNote("");
         setLeft(30);
         setStatus("done");
      }, 1200);
   };
   const resend = () => {
      setNote(`We sent a new link to ${address}.`);
      setLeft(30);
   };
   // Back to the form with the email selected, ready to change.
   const back = () => {
      returning.current = true;
      setStatus("idle");
   };

   return (
      <section aria-labelledby="reg-card-title" className="flex min-h-screen flex-col items-center justify-center bg-neutral-100 px-4 py-16 dark:bg-neutral-950">
         <div className="w-full max-w-sm">
            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-neutral-950/10 sm:p-8 dark:bg-neutral-900 dark:ring-neutral-800">
               <div id="reg-card-start" hidden={status === "done"}>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-neutral-50 dark:text-neutral-950"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg></span>
                  <h1 id="reg-card-title" className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Create your Lumora account</h1>
                  <p className="mt-2 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Free for three projects. No card needed.</p>

                  <button type="button" className="mt-8 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"><svg className="size-4.5" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>Sign up with Google</button>

                  <div className="my-6 flex items-center gap-3"><span className="h-px grow bg-neutral-200 dark:bg-neutral-800"></span><span className="text-xs text-neutral-600 dark:text-neutral-400">or</span><span className="h-px grow bg-neutral-200 dark:bg-neutral-800"></span></div>

                  <form id="reg-card-form" onSubmit={create} className="space-y-4">
                     <div>
                        <label htmlFor="reg-card-name" className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">Full name</label>
                        <input id="reg-card-name" onInvalid={onInvalid("name")} onChange={(event) => { if (event.target.value.trim()) setNameError(false); }} aria-invalid={nameError ? "true" : undefined} aria-describedby={nameError ? "reg-card-name-error" : undefined} name="name" type="text" autoComplete="name" required placeholder="Maya Ortiz" className="block h-10 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-600 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 aria-[invalid=true]:outline-red-600 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 dark:aria-[invalid=true]:outline-red-500" />
                        <p id="reg-card-name-error" hidden={!nameError} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700 dark:text-red-400"><svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg>Enter your name.</p>
                     </div>
                     <div>
                        <label htmlFor="reg-card-email" className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">Email</label>
                        <input id="reg-card-email" ref={emailRef} onInvalid={onInvalid("email")} onBlur={(event) => { if (event.target.value) setEmailError(emailProblem(event.target)); }} onChange={(event) => { if (emailError) setEmailError(emailProblem(event.target)); }} aria-invalid={emailError ? "true" : undefined} name="email" type="email" autoComplete="email" required placeholder="maya@northwind.com" aria-describedby="reg-card-email-msg" className="block h-10 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-600 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 aria-[invalid=true]:outline-red-600 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 dark:aria-[invalid=true]:outline-red-500" />
                        <p id="reg-card-email-msg" data-error={emailError ? "" : undefined} aria-live="polite" className="group mt-1.5 flex items-center gap-1.5 text-[13px] text-neutral-600 data-error:text-red-700 dark:text-neutral-400 dark:data-error:text-red-400"><svg className="hidden size-3.5 shrink-0 group-data-error:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg><span id="reg-card-email-msg-text">{emailError || EMAIL_HINT}</span></p>
                     </div>
                     <div>
                        <label htmlFor="reg-card-password" className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">Password</label>
                        <div className="relative">
                           <input id="reg-card-password" name="password" type={shown ? "text" : "password"} onChange={(event) => setPassword(event.target.value)} onInvalid={onInvalid("password")} aria-invalid={tried && !allMet ? "true" : undefined} autoComplete="new-password" required minLength="8" pattern="(?=.*\d)(?=.*[A-Za-z]).{8,}" aria-describedby="reg-card-rules" className="block h-10 w-full rounded-lg bg-neutral-100 pr-11 pl-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 aria-[invalid=true]:outline-red-600 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 dark:aria-[invalid=true]:outline-red-500" />
                           <button type="button" id="reg-card-toggle" onClick={() => setShown(!shown)} aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown ? "true" : "false"} aria-controls="reg-card-password" className="group absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center rounded-r-lg text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-950 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50">
                              <svg className="size-4 group-aria-pressed:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                              <svg className="hidden size-4 group-aria-pressed:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></svg>
                           </button>
                        </div>
                        <ul id="reg-card-rules" aria-live="polite" className="mt-2 space-y-1 text-[13px] text-neutral-600 dark:text-neutral-400">
                           {RULES.map((rule) => {
                              const met = rule.test(password);
                              return (
                                 <li key={rule.id} data-rule={rule.id} data-met={met ? "" : undefined} data-missed={tried && !met ? "" : undefined} className="group flex items-center gap-1.5 data-met:text-green-700 data-missed:text-red-700 dark:data-met:text-green-400 dark:data-missed:text-red-400"><svg className="size-3.5 shrink-0 group-data-met:hidden group-data-missed:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg><svg className="hidden size-3.5 shrink-0 group-data-met:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" /></svg><svg className="hidden size-3.5 shrink-0 group-data-missed:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg><span className="sr-only" data-rule-state="">{met ? "Done: " : tried ? "Missing: " : "Not yet: "}</span>{rule.words}</li>
                              );
                           })}
                        </ul>
                     </div>
                     <div className="flex gap-3">
                        <div className="flex h-5 shrink-0 items-center">
                           <div className="group grid size-4 grid-cols-1">
                              <input id="reg-card-news" name="news" type="checkbox" className="col-start-1 row-start-1 cursor-pointer appearance-none rounded-sm border border-neutral-500 bg-white checked:border-zinc-950 checked:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-neutral-500 dark:bg-neutral-900 dark:checked:border-zinc-50 dark:checked:bg-zinc-50 dark:focus-visible:outline-zinc-50" />
                              <svg className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white opacity-0 group-has-checked:opacity-100 dark:stroke-zinc-950" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 8L6 11L11 3.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                           </div>
                        </div>
                        <label htmlFor="reg-card-news" className="cursor-pointer text-sm text-neutral-950 dark:text-neutral-50">Email me product news and tips, about once a month</label>
                     </div>
                     <button type="submit" id="reg-card-submit" disabled={busy} aria-busy={busy ? "true" : undefined} className="group mt-2 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50">
                        <svg className="hidden size-4 animate-spin group-aria-busy:block motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
                        <span id="reg-card-submit-label">{busy ? "Creating account…" : "Create account"}</span>
                     </button>
                     <p className="text-xs text-neutral-600 dark:text-neutral-400">By creating an account, you agree to the <a href="#" className="rounded-sm text-neutral-950 underline decoration-neutral-950/30 underline-offset-2 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-neutral-50 dark:decoration-neutral-50/30 dark:focus-visible:outline-zinc-50">Terms</a> and <a href="#" className="rounded-sm text-neutral-950 underline decoration-neutral-950/30 underline-offset-2 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-neutral-50 dark:decoration-neutral-50/30 dark:focus-visible:outline-zinc-50">Privacy Policy</a>.</p>
                  </form>
               </div>

               <div id="reg-card-done" hidden={status !== "done"}>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /><path d="m16 19 2 2 4-4" /></svg></span>
                  <h1 id="reg-card-done-title" ref={doneTitleRef} tabIndex="-1" className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950 focus:outline-hidden dark:text-neutral-50">Check your email</h1>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">We sent a confirmation link to <span id="reg-card-address" className="font-medium break-words text-neutral-950 dark:text-neutral-50">{address}</span>. Open it to finish creating your account.</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                     <a href="#" className="inline-flex h-10 min-w-fit flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"><svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /></svg>Open Gmail</a>
                     <a href="#" className="inline-flex h-10 min-w-fit flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" /></svg>Open Outlook</a>
                  </div>
                  <div className="mt-8 border-t border-neutral-200 pt-6 text-sm dark:border-neutral-800">
                     <p className="text-neutral-600 dark:text-neutral-400">Didn't get it? Check your spam folder, or <button type="button" id="reg-card-resend" onClick={resend} disabled={left > 0} className="cursor-pointer rounded-sm font-medium text-zinc-950 underline decoration-zinc-950/30 underline-offset-4 transition-colors duration-150 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:cursor-not-allowed disabled:text-neutral-600 disabled:no-underline dark:text-zinc-50 dark:decoration-zinc-50/30 dark:focus-visible:outline-zinc-50 dark:disabled:text-neutral-400">resend the link<span id="reg-card-countdown" className="tabular-nums">{left > 0 ? ` in 0:${String(left).padStart(2, "0")}` : ""}</span></button>.</p>
                     <p id="reg-card-status" role="status" className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">{note}</p>
                     <button type="button" id="reg-card-back" onClick={back} className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:cursor-not-allowed disabled:hover:text-neutral-600 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:disabled:hover:text-neutral-400"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>Use a different email</button>
                  </div>
               </div>
            </div>
            <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">Already have an account? <a href="#" className="rounded-sm font-medium text-zinc-950 underline decoration-zinc-950/30 underline-offset-4 transition-colors duration-150 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:decoration-zinc-50/30 dark:focus-visible:outline-zinc-50">Sign in</a></p>
         </div>
      </section>
   );
}