"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Zap, Leaf, Target } from "lucide-react";

export function AboutClientPage() {
  const teamMembers = [
    {
      name: "C",
      role: "Contrôle",
      image: "/c.png",
      aiHint: "man portrait"
    },
    {
      name: "P",
      role: "Protection",
      image: "/t.png",
      aiHint: "woman portrait"
    },
    {
      name: "T",
      role: "Traitement",
      image: "/p.png",
      aiHint: "worker portrait"
    },
  ];

  const values = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "الأمان",
      description: "سلامة عائلتك هي أولويتنا القصوى. نستخدم منتجات آمنة ومصرح بها فقط.",
    },
    {
      icon: <Zap className="w-10 h-10 text-primary" />,
      title: "السرعة",
      description: "استجابة فورية وفعالية في التدخل لحل مشكلتك في أسرع وقت ممكن.",
    },
    {
      icon: <Leaf className="w-10 h-10 text-primary" />,
      title: "صديقة للبيئة",
      description: "نلتزم بحلول مستدامة تحافظ على البيئة وصحة محيطكم.",
    },
    {
      icon: <Target className="w-10 h-10 text-primary" />,
      title: "الجودة",
      description: "نضمن أعلى مستويات الجودة في كل خدمة نقدمها، مع متابعة مستمرة.",
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            عن شركة TPC SAHARA
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            رواد الحلول المتكاملة لمكافحة الآفات، نجمع بين الخبرة والتكنولوجيا لضمان بيئة صحية وآمنة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 max-w-7xl mx-auto">
          <div className="rounded-lg overflow-hidden shadow-xl transition-transform duration-300 hover:scale-105">
            <Image
              src="/we.png"
              alt="فريق العمل في الميدان"
              width={600}
              height={450}
              className="w-full h-full object-cover"
              data-ai-hint="team operations"
            />
          </div>
          <div>
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">مهمتنا ورؤيتنا</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              تأسست TPC SAHARA على مبدأ توفير حماية فعالة ومستدامة للمنازل والشركات من خطر الآفات. نحن نؤمن بأن كل فرد يستحق العيش والعمل في بيئة نظيفة وآمنة. لذلك، نستخدم أحدث التقنيات والمنتجات الصديقة للبيئة لتقديم خدمات لا تضاهى.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              رؤيتنا هي أن نكون الخيار الأول والأكثر ثقة في مجال مكافحة الحشرات في جميع أنحاء المغرب، مع التزامنا بالتميز في الخدمة، والابتكار المستمر، والمسؤولية البيئية.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-muted py-16 mb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary text-center mb-12">
              قيمنا الأساسية
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="text-center group">
                  <div className="bg-card p-4 rounded-full inline-block mb-4 shadow-md transition-transform duration-300 group-hover:scale-110">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-headline font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mb-24">
        <div className="text-center max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-12">
            تَعرّف على شعارنا
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-0">
                  <div className="overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`صورة ${member.name}`}
                      width={400}
                      height={400}
                      className="w-full h-auto object-cover transition-transform duration-300 hover:scale-110"
                      data-ai-hint={member.aiHint}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-headline font-bold">{member.name}</h3>
                    <p className="text-accent">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
