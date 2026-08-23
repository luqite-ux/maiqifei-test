'use client';

import { useState, type FormEvent } from 'react';
import { INQUIRY_TYPES } from '@/lib/constants';
import { submitInquiry } from '@/lib/inquiries';
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field';

interface InquiryFormProps {
  defaultType?: string;
  defaultSku?: string;
  defaultProductName?: string;
  variant?: 'light' | 'dark';
  onSuccess?: () => void;
}

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France',
  'Italy', 'Spain', 'Netherlands', 'Belgium', 'Sweden', 'Norway', 'Denmark',
  'Japan', 'South Korea', 'Singapore', 'Malaysia', 'Thailand', 'Indonesia',
  'India', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'South Africa', 'Brazil',
  'Mexico', 'Argentina', 'Chile', 'Other',
];

export function InquiryForm({
  defaultType = 'General Inquiry',
  defaultSku = '',
  defaultProductName = '',
  variant = 'light',
  onSuccess,
}: InquiryFormProps) {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [captchaRefreshKey, setCaptchaRefreshKey] = useState(0);

  const isLight = variant === 'light';
  const inputBase = `w-full px-4 py-3 text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-[#b8975a]/40 ${
    isLight
      ? 'bg-white border-[#e0d5c4] text-[#1a1208] placeholder:text-[#8a7d6b]'
      : 'bg-[#2d2010] border-[#3d3020] text-[#faf7f2] placeholder:text-[#8a7d6b]'
  }`;
  const labelBase = `block text-xs font-semibold tracking-widest uppercase mb-2 font-sans ${
    isLight ? 'text-[#8a7d6b]' : 'text-[#c4b89a]'
  }`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const result = await submitInquiry({
        type: String(formData.get('inquiryType') ?? defaultType),
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        company: String(formData.get('company') ?? ''),
        country: String(formData.get('country') ?? ''),
        productName: defaultProductName,
        sku: defaultSku,
        estimatedQuantity: String(formData.get('quantity') ?? ''),
        targetMarket: String(formData.get('targetMarket') ?? ''),
        message: String(formData.get('message') ?? ''),
        captchaToken: String(formData.get('captchaToken') ?? ''),
        captchaAnswer: String(formData.get('captchaAnswer') ?? ''),
        captchaScope: String(formData.get('captchaScope') ?? ''),
      });
      if (!result.ok) throw new Error(result.message);
      form.reset();
      setFormState('success');
      onSuccess?.();
    } catch (err) {
      setFormState('error');
      setCaptchaRefreshKey((key) => key + 1);
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    }
  }

  if (formState === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-[#b8975a] flex items-center justify-center mb-6">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10l5 5 7-9" stroke="#b8975a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className={`font-serif text-2xl mb-3 ${isLight ? 'text-[#1a1208]' : 'text-[#faf7f2]'}`}>
          Thank You
        </h3>
        <p className={`text-sm leading-relaxed max-w-sm ${isLight ? 'text-[#8a7d6b]' : 'text-[#c4b89a]'}`}>
          Your inquiry has been received. A member of our team will be in touch within one to two business days.
        </p>
        <button
          type="button"
          onClick={() => setFormState('idle')}
          className="mt-6 text-xs font-semibold tracking-widest uppercase text-[#b8975a] border-b border-[#b8975a]/40 hover:border-[#b8975a] transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelBase}>
            Full Name <span className="text-[#b8975a]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputBase}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>
            Business Email <span className="text-[#b8975a]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputBase}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputBase}
            placeholder="+1 234 567 8900"
          />
        </div>
        <div>
          <label htmlFor="company" className={labelBase}>
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputBase}
            placeholder="Your company name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="country" className={labelBase}>
            Country / Region <span className="text-[#b8975a]">*</span>
          </label>
          <select
            id="country"
            name="country"
            required
            className={`${inputBase} cursor-pointer`}
            defaultValue=""
          >
            <option value="" disabled>
              Select country
            </option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inquiryType" className={labelBase}>
            Inquiry Type <span className="text-[#b8975a]">*</span>
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            required
            className={`${inputBase} cursor-pointer`}
            defaultValue={defaultType}
          >
            {INQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {defaultSku && (
        <div>
          <label htmlFor="productSku" className={labelBase}>
            Product / SKU
          </label>
          <input
            id="productSku"
            name="productSku"
            type="text"
            readOnly
            className={`${inputBase} cursor-default`}
            defaultValue={`${defaultProductName} (${defaultSku})`}
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quantity" className={labelBase}>
            Estimated Quantity
            <span className={`ml-1 ${isLight ? 'text-[#8a7d6b]' : 'text-[#c4b89a]'}`}>(optional)</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            className={inputBase}
            placeholder="e.g. 500 units"
          />
        </div>
        <div>
          <label htmlFor="targetMarket" className={labelBase}>
            Target Market
            <span className={`ml-1 ${isLight ? 'text-[#8a7d6b]' : 'text-[#c4b89a]'}`}>(optional)</span>
          </label>
          <input
            id="targetMarket"
            name="targetMarket"
            type="text"
            className={inputBase}
            placeholder="e.g. European boutiques"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Message <span className="text-[#b8975a]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputBase} resize-none`}
          placeholder="Tell us about your fragrance project, brand vision, or any questions you have…"
        />
      </div>

      {formState === 'error' && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3" role="alert">
          {errorMessage}
        </p>
      )}

      <InquiryCaptchaField className="text-[#1a1208]" refreshKey={captchaRefreshKey} />

      <button
        type="submit"
        disabled={formState === 'submitting'}
        className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {formState === 'submitting' ? 'Sending Inquiry…' : 'Send Inquiry'}
      </button>

      <p className={`text-xs text-center ${isLight ? 'text-[#8a7d6b]' : 'text-[#c4b89a]'}`}>
        Your information is kept confidential and used only to respond to your inquiry.
      </p>
    </form>
  );
}
