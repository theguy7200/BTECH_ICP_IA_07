import { Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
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
    <div className="bg-gradient-to-b from-[#F7F4FF] via-[#FFF9F4] to-[#FFF9F4] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-4 py-1 text-xs font-bold text-[#5336C9]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
            Talk to SuryaGrid Engineers
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
            Schedule Your Free Solar Consultation
          </h1>
          <p className="mt-2 text-base text-[#77748A]">
            Whether you need a 3 kW home plant or a 1 MW industrial solar proposal, our local
            engineering teams respond within 2 business hours.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[26px] border border-[#7657F6]/15 bg-white p-6 shadow-xs space-y-4">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">Direct Channels</h2>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#EEE9FF] p-2.5 text-[#5336C9]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#77748A]">
                    Toll-Free / Solar Desk
                  </p>
                  <p className="text-sm font-extrabold text-[#17152D]">{BRAND.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#FFE0D2] p-2.5 text-[#FF7D91]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#77748A]">Email</p>
                  <p className="text-sm font-extrabold text-[#17152D]">{BRAND.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#BFE8FF] p-2.5 text-[#17152D]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#77748A]">Site Survey Hours</p>
                  <p className="text-sm font-semibold text-[#17152D]">
                    Monday – Saturday, 9:00 AM to 6:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#7657F6]/15 bg-white p-6 shadow-xs">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                Regional Engineering Hubs
              </h2>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {offices.map((o) => (
                  <div key={o.city} className="rounded-2xl bg-[#F7F4FF] p-4">
                    <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#5336C9]">
                      <MapPin className="h-4 w-4 text-[#FF7D91]" />
                      {o.city}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#77748A]">{o.address}</p>
                    <p className="mt-1.5 text-xs font-bold text-[#17152D]">{o.phone}</p>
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
