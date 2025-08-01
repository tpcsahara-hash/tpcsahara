import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Leaf, Clock, Building, Users, Bug, Rat, Shield, Droplets } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScorpionIcon } from "@/components/icons/ScorpionIcon";

export const metadata: Metadata = {
  title: "خدماتنا",
  description: "اكتشف خدماتنا المتكاملة لمكافحة الحشرات، بما في ذلك الإزالة الصديقة للبيئة، الاستجابة السريعة، الحلول التجارية، والطرق الآمنة للعائلات.",
};

export default function ServicesPage() {
  const services = [
    {
      icon: <Rat className="w-10 h-10 text-primary" />,
      title: "إبادة الفئران والقوارض",
      description: "نقدم حلولاً متكاملة للقضاء على جميع أنواع القوارض مع ضمان عدم عودتها، باستخدام طرق آمنة وفعالة.",
    },
    {
      icon: <Bug className="w-10 h-10 text-primary" />,
      title: "مكافحة الحشرات الزاحفة والطائرة",
      description: "نتخصص في إبادة الصراصير، النمل، البق، البعوض، والذباب، وكل الحشرات الأخرى التي تهدد راحتكم وصحتكم.",
    },
    {
      icon: <ScorpionIcon className="w-10 h-10 text-primary" />,
      title: "إبادة الزواحف والعقارب",
      description: "نوفر حماية شاملة ضد الزواحف الخطيرة مثل الثعابين والعقارب، خاصة في المناطق القريبة من الطبيعة.",
    },
    {
      icon: <Droplets className="w-10 h-10 text-primary" />,
      title: "التعقيم والتطهير البيئي",
      description: "خدمات تعقيم متقدمة للمنازل والمؤسسات للقضاء على الفيروسات والبكتيريا وتوفير بيئة صحية وآمنة.",
    },
    {
      icon: <Building className="w-10 h-10 text-primary" />,
      title: "حلول مخصصة للفنادق والمطاعم",
      description: "برامج متكاملة ومصممة خصيصًا لقطاع الضيافة والمطاعم لضمان خلوها من الآفات والحفاظ على سمعتها.",
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "خدمات آمنة للمنازل",
      description: "نستخدم منتجات صديقة للبيئة وآمنة على الأطفال، النساء الحوامل، وكبار السن، مع الحرص على صحتكم.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">خدماتنا</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          نقدم مجموعة شاملة من خدمات مكافحة الآفات المصممة لتلبية احتياجات المنازل والشركات بأعلى معايير الجودة والأمان.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card key={index} className="flex flex-col text-center p-6 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <CardHeader className="flex flex-col items-center space-y-4">
              <div className="bg-primary/10 p-4 rounded-full">
                {service.icon}
              </div>
              <CardTitle className="font-headline text-2xl h-16 flex items-center">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
            <CardFooter className="justify-center pt-4">
              <Button asChild>
                <Link href="/contact">اطلب الخدمة الآن</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
