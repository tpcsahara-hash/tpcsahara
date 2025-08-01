
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rat, Bug, ShieldCheck, Zap, Leaf } from "lucide-react";
import { ScorpionIcon } from "@/components/icons/ScorpionIcon";
import { Products } from "@/components/home/Products";

export default function Home() {
  const services = [
    {
      icon: <Rat className="w-12 h-12 text-primary" />,
      title: "مكافحة القوارض",
      description: "حلول فعالة وآمنة للتخلص من الفئران والجرذان.",
      link: "/services"
    },
    {
      icon: <Bug className="w-12 h-12 text-primary" />,
      title: "مكافحة الحشرات",
      description: "نتعامل مع جميع أنواع الحشرات الزاحفة والطائرة.",
      link: "/services"
    },
    {
      icon: <ScorpionIcon className="w-12 h-12 text-primary" />,
      title: "مكافحة العقارب",
      description: "نقدم حلول متخصصة لمكافحة العقارب وحماية محيطك.",
      link: "/services"
    },
  ];

  const whyChooseUs = [
    {
      icon: <ShieldCheck className="w-12 h-12 text-accent" />,
      title: "آمن",
      description: "نستخدم منتجات آمنة على الأطفال والحيوانات الأليفة.",
    },
    {
      icon: <Zap className="w-12 h-12 text-accent" />,
      title: "سريع",
      description: "استجابة سريعة لطلباتكم في أي وقت وفي كل مكان.",
    },
    {
      icon: <Leaf className="w-12 h-12 text-accent" />,
      title: "صديق للبيئة",
      description: "حلولنا تحترم البيئة وتضمن لكم محيطًا صحيًا.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative h-screen flex items-center justify-center text-white text-center px-4">
          <Image
            src="/hero-bg.png"
            alt="Pest control technician working"
            fill
            style={{objectFit: 'cover', objectPosition: 'left center'}}
            quality={100}
            priority
            className="-z-10"
            data-ai-hint="pest control technician"
          />
          <div className="absolute inset-0 bg-black/60 z-0"></div>
          <div className="relative z-10 space-y-6">
            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
              احمي بيتك و عملك
            </h1>
            <p className="text-lg md:text-2xl max-w-2xl mx-auto drop-shadow-md">
              TPC SAHARA تقدم حلولاً متكاملة لمكافحة الآفات.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold"
            >
              <Link href="/contact">احصل على استشارة مجانية</Link>
            </Button>
          </div>
        </section>
        
        <section id="services" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
              خدماتنا الرئيسية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Link href={service.link} key={index} className="block group">
                  <Card
                    className="text-center p-6 shadow-lg group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300 h-full"
                  >
                    <CardHeader className="flex flex-col items-center space-y-4">
                      {service.icon}
                      <CardTitle className="font-headline">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
             <div className="text-center mt-12">
                <Button asChild size="lg">
                    <Link href="/services">عرض كل الخدمات</Link>
                </Button>
            </div>
          </div>
        </section>

        <section id="why-us" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
              لماذا تختارنا؟
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-secondary-foreground">
              {whyChooseUs.map((reason, index) => (
                <div key={index} className="flex flex-col items-center text-center group">
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    {reason.icon}
                  </div>
                  <h3 className="text-2xl font-headline font-semibold mt-4 mb-2">
                    {reason.title}
                  </h3>
                  <p className="max-w-xs">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Products />

        <section id="about" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-primary">
              من نحن؟
            </h2>
            <p className="max-w-3xl mx-auto text-muted-foreground text-lg mb-8">
              نحن في TPC SAHARA، نفخر بكوننا شركة رائدة في مجال مكافحة الحشرات والقوارض. بخبرة تمتد لسنوات، نلتزم بتقديم خدمات عالية الجودة تضمن لكم بيئة آمنة وخالية من الآفات، سواء في منازلكم أو مقرات أعمالكم.
            </p>
            <Button asChild variant="outline">
              <Link href="/about">اعرف المزيد عنا</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
