
import Link from "next/link";
import { Leaf, Phone, Facebook, Instagram, Mail } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";

export function Footer() {
  const socialLinks = [
    { href: "https://www.facebook.com/share/p/1EkdRYHwxz/", icon: <Facebook className="h-6 w-6" />, label: "Facebook", target: "_blank" },
    { href: "https://www.instagram.com/tpcsahara?igsh=MTByZXg4YTI3YmJ5Nw==", icon: <Instagram className="h-6 w-6" />, label: "Instagram", target: "_blank" },
  ];
  
  const phoneNumber = "0627539026";
  const whatsappNumber = "212627539026";

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-right">
          <div className="flex flex-col items-center md:items-start col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline text-primary">
                TPC SAHARA
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              الحل الأمثل لبيئة نظيفة وآمنة. نقدم خدمات مكافحة الآفات بكفاءة واحترافية عالية في جميع أنحاء المغرب.
            </p>
             <div className="flex justify-center md:justify-start gap-4 mt-6">
              {socialLinks.map((social) => (
                <Link key={social.label} href={social.href} target={social.target} rel="noopener noreferrer" aria-label={social.label} className="text-muted-foreground hover:text-primary transition-colors">
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-headline font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">خدماتنا</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-headline font-semibold mb-4">تواصل معنا</h3>
            <div className="space-y-3 flex flex-col items-center md:items-start">
              <a href={`tel:+${phoneNumber}`} className="flex items-center gap-2 group">
                <Phone className="h-5 w-5 text-primary group-hover:text-accent transition-colors" />
                <span className="hover:text-primary transition-colors">{phoneNumber}</span>
              </a>
              <a href={`mailto:tpcsahara@gmail.com`} className="flex items-center gap-2 group">
                <Mail className="h-5 w-5 text-primary group-hover:text-accent transition-colors" />
                <span className="hover:text-primary transition-colors">tpcsahara@gmail.com</span>
              </a>
              <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("السلام عليكم، أرغب في الحصول على استشارة مجانية.")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
                <WhatsappIcon className="h-5 w-5 text-primary group-hover:text-accent transition-colors" />
                <span className="hover:text-primary transition-colors">تواصل عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} TPC SAHARA. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
