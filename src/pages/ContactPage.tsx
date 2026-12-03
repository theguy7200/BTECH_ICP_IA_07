import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { BRAND } from '../data/solarData';

export function ContactPage() {
  const offices = [
    {
      city: 'Bengaluru (HQ)',
      address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
      phone: '+91 80 4719 2800',
    },
    {
      city: 'Pune',
      address: 'Baner High Street Business Bay, Baner, Pune 411045',
      phone: '+91 20 6721 4400',
    },
    {
      city: 'Ahmedabad',
      address: 'SG Highway Corporate Park, Bodakdev, Ahmedabad 380054',
      phone: '+91 79 4890 1900',
    },
    {
      city: 'Delhi NCR',
      address: 'Golf Course Extension Road, Sector 65, Gurugram 122018',
      phone: '+91 124 419 7200',
    },
  ];

  return (
    <div className="bg-slate-50/70 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0B3D2E]">
            Talk to SuryaGrid Engineers
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Schedule Your Free Solar Consultation
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Whether you need a 3 kW home plant or a 1 MW industrial solar proposal, our local
            engineering teams respond within 2 business hours.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Direct Channels</h2>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#0B3D2E]" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Toll-Free / Solar Desk</p>
                  <p className="text-sm font-bold text-[#0F172A]">{BRAND.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#0B3D2E]" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Email</p>
                  <p className="text-sm font-bold text-[#0F172A]">{BRAND.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#0B3D2E]" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Site Survey Hours</p>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Monday – Saturday, 9:00 AM to 6:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0F172A]">Regional Engineering Hubs</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {offices.map((o) => (
                  <div key={o.city} className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#0B3D2E]">
                      <MapPin className="h-4 w-4 text-[#F59E0B]" />
                      {o.city}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{o.address}</p>
                    <p className="mt-1.5 text-xs font-bold text-[#0F172A]">{o.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm source="contact" />
          </div>
        </div>
      </div>
    </div>
  );
}
