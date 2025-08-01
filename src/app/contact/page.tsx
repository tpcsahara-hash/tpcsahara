
import { ContactForm } from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description: "تواصل مع فريق TPC SAHARA للحصول على استشارة مجانية. اتصل بنا عبر الهاتف، واتساب، أو املأ نموذج الاتصال.",
};

export default function ContactPage() {
  const phoneNumber = "0627539026";
  const whatsappNumber = "212627539026";

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">اتصل بنا</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          نحن هنا لمساعدتك. تواصل معنا اليوم للحصول على استشارة مجانية وبدون التزام.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">أرسل لنا رسالة</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">معلومات التواصل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                يمكنك أيضًا التواصل معنا مباشرة عبر القنوات التالية:
              </p>
              <div className="space-y-4">
                <a href={`tel:+${phoneNumber}`} className="flex items-center gap-4 group text-lg">
                  <Phone className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                  <span className="font-medium hover:text-primary transition-colors">{phoneNumber}</span>
                </a>
                <a href={`mailto:tpcsahara@gmail.com`} className="flex items-center gap-4 group text-lg">
                  <Mail className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                  <span className="font-medium hover:text-primary transition-colors">tpcsahara@gmail.com</span>
                </a>
              </div>
            </CardContent>
          </Card>
          
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("السلام عليكم، أرغب في الحصول على استشارة مجانية بخصوص خدمات مكافحة الآفات.")}`} target="_blank" rel="noopener noreferrer" className="w-full">
            <Button size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-8 text-xl">
              <WhatsappIcon className="h-8 w-8 me-4" />
              تواصل معنا عبر واتساب
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
