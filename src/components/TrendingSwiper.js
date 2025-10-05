"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import Link from "next/link";

export default function TrendingSwiper({ posts }) {
  if (!posts || posts.length === 0)
    return <p className="text-center text-gray-400">No trending posts yet 😕</p>;

  return (
    <div className="my-6">
      <h2 className="text-2xl font-bold text-orange-600 mb-3 text-center">
        🔥 Hottest Topics
      </h2>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {posts.map((post) => (
          <SwiperSlide key={post.id}>
            <Link href={`/blogs/${post.id}`}>
              <div className="bg-white border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{post.summary}</p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
