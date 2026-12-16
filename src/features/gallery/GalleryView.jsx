"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAllGalleryPost } from "@/hooks/useReactQuery";
import { Loader2 } from "lucide-react";

export default function GalleryView({ initialData }) {
  const { data, isLoading } = useAllGalleryPost(initialData);
  return (
    <div className="max-w-[85rem] py-20 mx-auto px-4 ">
      {isLoading ? (
        <div className="w-full h-20 grid place-content-center">
          <Loader2 className="animate-spin" />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3  gap-6">
          {data?.posts?.map((item, index) => (
            <Card data-aos="fade-up" className="pt-0 overflow-hidden group" key={item?._id || index}>
              <CardHeader className="px-0 w-full h-60 border-b overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300 ease-in-out"
                  src={item.image}
                  alt={item?.title || "TSSR Council gallery photo"}
                  loading="lazy"
                />
              </CardHeader>
              <CardContent>
                <CardTitle className="capitalize">
                  <h2>{item?.title?.toLowerCase()}</h2>
                </CardTitle>
                <CardDescription className="capitalize">{item?.description?.toLowerCase()}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
