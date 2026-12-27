import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios.js';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!agreed) {
      setMessage({ type: 'error', text: 'Please agree to the Terms and Conditions and Privacy Policy.' });
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post('/users/signup', form);
      const result = res.data;
      if (!res) throw new Error(result.message || 'Unable to create your account.');
      setMessage({
        type: 'success',
        text: result.message || 'Your account has been created successfully.',
      });
      setForm({ name: '', email: '', password: '', confirmPassword: '' });
      setAgreed(false);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Unable to connect to the server. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen grid-cols-1 bg-[#f1f7fc] font-sans text-[#080a0d] md:grid-cols-2 xl:grid-cols-[1.04fr_0.96fr]">
      <section className="select-none flex items-center justify-center px-[6%] py-7 md:px-[6.8%] md:py-12" aria-labelledby="signup-intro-title">
        <div className="w-full max-w-130">
          <div className="relative mb-1.75 h-[clamp(145px,42vw,205px)] w-full md:h-[clamp(150px,21vw,205px)]" aria-label="PC gaming components">
            <img draggable={false} className="absolute bottom-[4%] left-[8%] z-0 h-4.5 w-[84%] object-fill" src="/images/ui/signup/eclipse.png" alt="" />
            <img draggable={false} className="absolute bottom-[8%] left-px z-10 h-full w-[98%] object-contain object-bottom" src="/images/ui/signup/pcparts.png" alt="Gaming PC components" />
          </div>
          <h1 
            className="mb-0.75 text-[27px] leading-[1.15] tracking-[-1.2px] sm:text-[30px] md:text-[clamp(28px,3vw,38px)]" 
            id="signup-intro-title"
          >
              Create Your Account
          </h1>
          <p className="m-0 text-[13px] leading-[1.35] md:text-sm">
            Join <b>PC Guild</b> and Get Access to exclusive <br className="hidden md:block" /> Deals and more
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-[4%] py-6 sm:px-[6%] md:px-[5.5%]" aria-labelledby="signup-title">
        <div className="flex w-full max-w-150 flex-col justify-center rounded-[14px] bg-white px-[clamp(24px,5.6vw,58px)] py-8 md:h-full md:max-h-180 md:py-7">
          <header>
            <h2 className="mb-1.25 text-3xl font-bold leading-[1.2] tracking-[-0.6px]" id="signup-title">
              Sign Up
            </h2>
            <p className="m-0 text-sm text-[#50545a]">
              Have already an Account?
              <Link className="ml-1.75 text-[#0783f9] hover:underline" to="/login">
                Log In
              </Link>
            </p>
          </header>

          <form className="mt-6.75 flex flex-col gap-1.5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-0.5 text-sm" htmlFor="signup-name">Full name</label>
              <input
                id="signup-name"
                name="name" 
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder='Full name'
                required
                className="
                  mb-5 h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                  bg-white px-2.75 outline-none focus:border-[#0783f9]
                  focus:ring-[3px] focus:ring-[#0783f91c]
                "
              />
            </div>

            <div>
              <label className="mb-0.5 text-sm" htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email" 
                name="email"
                type="email"
                autoComplete="email" 
                value={form.email}
                onChange={handleChange}
                placeholder='Email@example.com'
                required
                className="
                  mb-5 h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                  bg-white px-2.75 outline-none focus:border-[#0783f9]
                  focus:ring-[3px] focus:ring-[#0783f91c]
                "
              />
            </div>

            <div>
              <label className="mb-0.5 text-sm" htmlFor="signup-password">Password</label>
              <input 
                id="signup-password" 
                name="password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                placeholder='Create password'
                required
                className="
                  mb-5 h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                  bg-white px-2.75 outline-none focus:border-[#0783f9]
                  focus:ring-[3px] focus:ring-[#0783f91c]
                "
              />
            </div>

            <div>
              <label className="mb-0.5 text-sm" htmlFor="signup-confirm-password">Confirm Password</label>
              <input 
                id="signup-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder='Confirm password'
                required
                className="
                  mb-5 h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                  bg-white px-2.75 outline-none focus:border-[#0783f9]
                  focus:ring-[3px] focus:ring-[#0783f91c]
                "
              />
            </div>

            <div>
              <label className="mt-1 mb-5 flex items-start gap-1.5 text-[11px] leading-normal text-[#53575e] sm:text-xs">
                <input 
                  type="checkbox" 
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-px h-3.75 w-3.75 shrink-0 accent-[#1682ec] cursor-pointer" 
                />
                <span>
                  I Agree to the <a className="text-[#0783f9] hover:underline" href="/terms">Terms and Condition</a> and <a className="text-[#0783f9] hover:underline" href="/privacy">Privacy Policy</a>
                </span>
              </label>
            </div>

          {message && (
            <p
              className={`-mt-2 mb-3.5 text-xs leading-[1.4] underline ${
                message.type === 'success'
                  ? 'text-green-700 dark:text-green-400'
                  : 'text-[#b42318] dark:text-red-400'
              }`}
              role="status"
            >
              {message.text}
            </p>
          )}
            <button className="min-h-10.5 w-full cursor-pointer rounded-[11px] border-0 bg-[#087ffa] text-[19px] font-semibold text-white hover:bg-[#006ee0] disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Signup;
