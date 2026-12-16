import { useState } from 'react';
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import AuthContext from '../context/authContext.jsx';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/user/login-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, rememberMe }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Unable to log in. Please try again.');

      login(result.user);
      navigate('/');
    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen grid-cols-1 bg-[#f1f7fc] font-sans text-[#080a0d] md:grid-cols-2">
      <section className="flex items-center justify-center px-[6%] py-8 md:px-[6.4%]" aria-labelledby="login-welcome-title">
        <div className="w-full max-w-115">
          <div className="select-none relative mb-2 h-[clamp(160px,25vw,230px)] w-full">
            <img draggable={false} className="absolute bottom-[3%] left-[18%] z-0 h-4.5 w-[64%] object-fill" src="/images/ui/login/eclipse.png" alt="" />
            <img draggable={false} className="absolute bottom-[8%] left-[7%] z-10 h-full w-[86%] object-contain object-bottom" src="/images/ui/login/macbook.png" alt="Colorful laptop" />
          </div>
          <h1 className="mb-0 text-[30px] font-bold leading-[1.15] tracking-[-1px] sm:text-[32px]" id="login-welcome-title">Welcome Back!</h1>
          <p className="m-0 text-[13px] leading-[1.35]">Join <strong>PC Guild</strong> and Get Access to exclusive<br className="hidden sm:block" /> Deals and more</p>
        </div>
      </section>

      <section className="flex items-center justify-center px-[4%] py-6 sm:px-[6%] md:px-[5.5%]" aria-labelledby="login-title">
        <div className="flex w-full max-w-150 flex-col justify-center rounded-[14px] bg-white px-[clamp(24px,5.6vw,58px)] py-8 md:h-full md:max-h-180 md:py-7">
          <header>
            <h2 className="mb-1 text-3xl font-bold leading-[1.2] tracking-[-0.6px]" id="login-title">Login</h2>
            <p className="m-0 text-sm text-[#50545a]">Don't Have an Account?<Link className="ml-1.5 text-[#0783f9] hover:underline" to="/signup">Sign up</Link></p>
          </header>

          <form className="mt-7 flex flex-col" onSubmit={handleSubmit}>
            <label className="mb-0.5 text-sm" htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="You@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="
                h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                bg-white px-2.75 outline-none focus:border-[#0783f9]
                focus:ring-[3px] focus:ring-[#0783f91c]
              "
            />

            <label className="mb-0.5 mt-5 text-sm" htmlFor="login-password">Password</label>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="
                  h-9.75 w-full rounded-[9px] border border-[#9aa9bd]
                  bg-white px-2.75 outline-none focus:border-[#0783f9]
                  focus:ring-[3px] focus:ring-[#0783f91c]
                "
              />
              <button
                className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-base text-[#202124] hover:text-[#0783f9] cursor-pointer"
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between px-3">
              <label className="flex items-center gap-1.5 text-xs text-[#50545a] cursor-pointer">
                <input className="h-4 w-4 accent-[#0783f9]" type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
                Remember me
              </label>
              <Link className="text-xs text-[#0783f9] hover:underline" to="/forgot-password">Forgot Password?</Link>
            </div>

            {message && <p className="mt-4 text-xs leading-[1.4] text-[#b42318]" role="status">{message}</p>}
            <button className="mt-10.5 min-h-10.75 w-full cursor-pointer rounded-xl border-0 bg-[#087ffa] text-xl font-semibold text-white hover:bg-[#006ee0] disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="my-7.5 flex items-center gap-1 text-xs text-[#777]" aria-label="or continue with">
            <span className="h-px flex-1 bg-[#999]" />
            <span className="whitespace-nowrap">or continue with</span>
            <span className="h-px flex-1 bg-[#999]" />
          </div>

          <button className="mx-auto flex h-11.5 w-38 items-center justify-center gap-2 rounded-xl border border-[#c6ced8] bg-white text-lg text-[#171717] hover:bg-gray-50" type="button">
            <FcGoogle className="text-[28px]" aria-hidden="true" />
            Google
          </button>
        </div>
      </section>
    </main>
  );
}

export default Login;
