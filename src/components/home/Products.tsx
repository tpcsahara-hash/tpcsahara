"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Products() {
  const products = [
    { id: 1, title: "منتج 1", image: "/1.png" },
    { id: 2, title: "منتج 2", image: "/2.png" },
    { id: 3, title: "منتج 3", image: "/3.png" },
    { id: 4, title: "منتج 4", image: "/4.png" },
    { id: 5, title: "منتج 5", image: "/5.png" },
    { id: 6, title: "منتج 6", image: "/6.png" },
    { id: 7, title: "منتج 7", image: "/7.png" },
    { id: 8, title: "منتج 8", image: "/8.png" },
  ]

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <section id="products" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            المنتجات المستخدمة في شركتنا
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            نستخدم منتجات عالية الأداء لتحقيق أفضل النتائج
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
            direction: 'rtl',
          }}
          className="w-full max-w-5xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="-ml-4">
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                <div className="p-1">
                  <Card className="overflow-hidden shadow-lg group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="flex aspect-video items-center justify-center p-0">
                       <Image
                          src={product.image}
                          alt={product.title}
                          width={400}
                          height={225}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint="product pest control"
                        />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center items-center gap-4 mt-8">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
