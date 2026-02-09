import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin, Headphones } from "lucide-react";

const OFFICE_HOURS = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM", open: true },
  { day: "Saturday", hours: "10:00 AM – 2:00 PM", open: true },
  { day: "Sunday", hours: "Closed", open: false },
];

export function ContactInfoSidebar() {
  return (
    <div className="lg:col-span-2">
      <div className="bg-gray-50 rounded-2xl p-8 sticky top-28">
        <h3 className="text-lg font-bold text-navy-900 mb-6">
          Contact Information
        </h3>

        <div className="space-y-6">
          <ContactInfoItem
            icon={Mail}
            title="Email"
            href={`mailto:${siteConfig.contact.email}`}
            text={siteConfig.contact.email}
          />
          <ContactInfoItem
            icon={Phone}
            title="Phone"
            href={`tel:${siteConfig.contact.phone}`}
            text={siteConfig.contact.phone}
          />
          <ContactInfoItem
            icon={MapPin}
            title="Office"
            text={siteConfig.contact.address}
          />
        </div>

        {/* Office Hours */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-navy-900 mb-3">
            Office Hours
          </h4>
          <div className="space-y-2 text-sm text-gray-600">
            {OFFICE_HOURS.map((item) => (
              <div key={item.day} className="flex justify-between">
                <span>{item.day}</span>
                <span
                  className={`font-medium ${item.open ? "text-navy-900" : "text-gray-400"}`}
                >
                  {item.hours}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Support */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-navy-900 mb-2">
            Need urgent help?
          </h4>
          <p className="text-sm text-gray-600 mb-3">
            Enterprise customers have access to 24/7 priority support.
          </p>
          <Button variant="outline" size="sm" className="w-full">
            <Headphones className="w-4 h-4" />
            Emergency Support
          </Button>
        </div>
      </div>
    </div>
  );
}

interface ContactInfoItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  href?: string;
}

function ContactInfoItem({ icon: Icon, title, text, href }: ContactInfoItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-sm font-semibold text-navy-900">{title}</div>
        {href ? (
          <a href={href} className="text-sm text-brand-600 hover:underline">
            {text}
          </a>
        ) : (
          <p className="text-sm text-gray-600">{text}</p>
        )}
      </div>
    </div>
  );
}

