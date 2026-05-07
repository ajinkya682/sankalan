import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { AuthShell } from '../layouts/AuthShell';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('worker');
  const [form, setForm] = useState({ name: '', mobile: '', otp: '', password: '' });
  const [otpReady, setOtpReady] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function requestOtp(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await api.post('/auth/worker/request-otp', {
        name: form.name,
        mobile: form.mobile
      });
      setOtpReady(true);
      setMessage(`OTP तयार आहे. डिफॉल्ट OTP: ${response.data.otp}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'OTP तयार करण्यात अडचण आली.');
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await api.post('/auth/worker/verify-otp', {
        mobile: form.mobile,
        otp: form.otp
      });
      login(response.data);
      navigate('/worker');
    } catch (error) {
      setMessage(error.response?.data?.message || 'OTP पडताळणी अयशस्वी.');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminLogin(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await api.post('/auth/admin/login', {
        mobile: form.mobile,
        password: form.password
      });
      login(response.data);
      navigate('/admin');
    } catch (error) {
      setMessage(error.response?.data?.message || 'प्रशासक लॉगिन अयशस्वी.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="डिजिटल संकलन"
      subtitle="आंगणवाडी सेविकांसाठी सोपी, जलद आणि मोबाईलसाठी तयार प्रणाली"
    >
      <div className="mb-4 grid grid-cols-2 rounded-3xl bg-white p-2 shadow-card">
        <button
          type="button"
          onClick={() => {
            setMode('worker');
            setMessage('');
          }}
          className={`rounded-2xl px-4 py-3 text-sm font-semibold ${mode === 'worker' ? 'bg-brand-600 text-white' : 'text-slate-500'}`}
        >
          सेविका
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('admin');
            setMessage('');
          }}
          className={`rounded-2xl px-4 py-3 text-sm font-semibold ${mode === 'admin' ? 'bg-brand-600 text-white' : 'text-slate-500'}`}
        >
          प्रशासक
        </button>
      </div>

      <div className="rounded-[32px] bg-white p-5 shadow-card">
        {mode === 'worker' ? (
          <form onSubmit={otpReady ? verifyOtp : requestOtp} className="space-y-4">
            {!otpReady ? (
              <>
                <FormInput
                  label="नाव"
                  placeholder="उदा. सीमा ताई"
                  value={form.name}
                  onChange={(value) => setForm((current) => ({ ...current, name: value }))}
                />
                <FormInput
                  label="मोबाईल क्रमांक"
                  placeholder="10 अंकी क्रमांक"
                  value={form.mobile}
                  onChange={(value) => setForm((current) => ({ ...current, mobile: value }))}
                />
              </>
            ) : (
              <FormInput
                label="OTP"
                placeholder="डिफॉल्ट OTP टाका"
                value={form.otp}
                onChange={(value) => setForm((current) => ({ ...current, otp: value }))}
              />
            )}

            {message ? <p className="rounded-2xl bg-brand-50 p-3 text-sm text-brand-800">{message}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-brand-600 px-4 py-4 text-base font-semibold text-white"
            >
              {loading ? 'कृपया थांबा...' : otpReady ? 'लॉगिन करा' : 'OTP मिळवा'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <FormInput
              label="मोबाईल क्रमांक"
              placeholder="प्रशासक क्रमांक"
              value={form.mobile}
              onChange={(value) => setForm((current) => ({ ...current, mobile: value }))}
            />
            <FormInput
              label="पासवर्ड"
              type="password"
              placeholder="पासवर्ड"
              value={form.password}
              onChange={(value) => setForm((current) => ({ ...current, password: value }))}
            />
            {message ? <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-ink px-4 py-4 text-base font-semibold text-white"
            >
              {loading ? 'कृपया थांबा...' : 'प्रशासक लॉगिन'}
            </button>
          </form>
        )}
      </div>
    </AuthShell>
  );
}

function FormInput({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-600">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-14 w-full rounded-2xl border border-slate-200 px-4 outline-none ring-brand-200 transition focus:ring"
      />
    </label>
  );
}
