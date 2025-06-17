"use client";
import React, { useEffect, useRef, useState } from "react";
import BlogCard from "@/shared/components/BlogCard";
import HeaderSections from "@/shared/components/HeaderSections";
import Search from "@/shared/components/Search";
import Banner from "@/shared/components/Banner";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import SwiperComponent from "@/shared/components/Swiper";
import Button from "@/shared/components/Button";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { ArticleFacade } from "@/services/facade/article.facade";
import { formatDate } from "@/utils/dateUtil";
import { useWindowWidth } from "@/hook/useWindowWidth";
import BlogCardSkeleton from "@/shared/components/BlogCardSkeleton";
import HeaderSectionsSkeleton from "@/shared/components/HeaderSectionsSkeleton";

type FiltersType = {
  field: string;
  operator: string;
  value: string;
};

type CategorySearchType = {
  query: string;
  searchFields: string[];
  page: number;
  limit: number;
  filters: FiltersType[];
};

export default function Page() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [articles, setArticles] = useState<any[]>([]);
  const [defaultArticles, setDefaultArticles] = useState<any[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [articlePins, setArticlePins] = useState<any[]>([]);
  const [categorys, setCategorys] = useState<any[]>([]);
  const [overrideCategoryName, setOverrideCategoryName] = useState<string | null>(null);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);
  const width = useWindowWidth();
  const isMobile = width < 768;
  const limit = 100;
  const searchRef = useRef<HTMLDivElement>(null);
  const displayArticlePins = articlePins.length === 0 ? defaultArticles.slice(0, 2) : articlePins;
  const displayArticles = activeCategoryId ? articles : articlePins.length === 0 ? defaultArticles.slice(2) : articles;
  const configPreview = {
    slidesPerView: 1,
    spaceBetween: 15,
    loop: true,
    pagination: {
      clickable: true,
    },
    navigation: true,
    modules: [Autoplay, Pagination, Navigation],
    lazy: {
      loadPrevNext: true,
    },
    autoHeight: false,
    autoplay: {
      delay: 8000,
      disableOnInteraction: false,
    },
  } as SwiperOptions;

  const configChip = {
    slidesPerView: 10,
    spaceBetween: 10,
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
      1280: {
        slidesPerView: 5,
      },
    },
  } as SwiperOptions;

  useEffect(() => {
    _searchArticle();
    _searchArticlePins();
    _searchCategory();

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const _searchArticle = async () => {
    setIsLoadingArticles(true); // เริ่มโหลด
    const body: any = { limit };
    const res = await ArticleFacade.search(body);
    setArticles(res?.data?.data);
    setDefaultArticles(res?.data?.data);
    setIsLoadingArticles(false); // โหลดเสร็จ
  };

  const _searchArticlePins = async () => {
    const body: any = { limit };
    const res = await ArticleFacade.searchPin(body);
    setArticlePins(res?.data.data);
  };

  const _searchCategory = async () => {
    const body: CategorySearchType = {
      query: "",
      searchFields: [],
      page: 1,
      limit: 10,
      filters: [
        {
          field: "createdAt",
          operator: "gte",
          value: "2024-05-19T00:00:00.000Z",
        },
        {
          field: "createdAt",
          operator: "lte",
          value: "2025-05-19T23:59:59.999Z",
        },
      ],
    };

    const res = await ArticleFacade.searchCategory(body);
    setCategorys(res.data.data);
  };

  const handleCategoryClick = (category: any) => {
    setIsLoadingArticles(true);

    if (activeCategoryId === category.id) {
      // ยกเลิกการเลือก
      setArticles(defaultArticles);
      setActiveCategoryId(null);
      setOverrideCategoryName(null);
    } else {
      // เลือกหมวดหมู่ใหม่
      setArticles(category.articles || []);
      setActiveCategoryId(category.id);
      setOverrideCategoryName(category.name);
    }

    setIsLoadingArticles(false);
  };

  return (
    <>
      <div className="flex flex-col py-16 px-10">
        <h1 className="md:!text-6xl lg:!text-[88px]">Articles / Blog</h1>
        <h5 className="!text-lg sm:!text-[28px] md:!text-[32px] !font-normal">
          Get the latest updates for your trip to Thailand
        </h5>
      </div>
      {displayArticlePins && displayArticlePins.length > 0 ? (
        <HeaderSections data={displayArticlePins} config={configPreview} />
      ) : (
        <HeaderSectionsSkeleton />
      )}
      <div className="container">
        <div className="sticky top-0 z-10 bg-white py-6">
          <div className="flex items-center" ref={searchRef}>
            {isSearchOpen === false && <h5>Recent Articles</h5>}
            <div className="flex lg:hidden w-fit grow justify-end">
              <Search classNames="flex-none" icon={true} isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
            </div>
          </div>
          <div className="mt-5 lg:mt-10 flex items-center !space-x-4">
            <SwiperComponent
              className="swiper-chip"
              config={configChip}
              slides={categorys.map((category, i) => (
                <div className="py-1" key={i}>
                  <Button
                    label={
                      <p className={`footnote ${activeCategoryId === category.id ? "!text-white" : "!text-black"}`}>
                        {category.name}
                      </p>
                    }
                    impact={activeCategoryId === category.id ? "bold" : "outlined"}
                    size="small"
                    shape="pill"
                    tone={activeCategoryId === category.id ? "primary" : "light"}
                    onClick={() => handleCategoryClick(category)}
                  />
                </div>
              ))}
            />

            <div className="hidden lg:block grow pl-4">
              <Search classNames="flex-none" />
            </div>
          </div>
        </div>
        <div className="mt-8 grid lg:grid-cols-3 md:grid-cols-2 gap-4">
          {isLoadingArticles ? (
            Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
          ) : displayArticles.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 py-12 text-2xl">ไม่มีบทความที่จะแสดง</div>
          ) : (
            displayArticles.map((data, i) => (
              <React.Fragment key={i}>
                <BlogCard
                  href={data.slug ? `/articles/${data.slug}` : ""}
                  imageUrl={isMobile ? data?.coverImageMobile?.fileUrl : data?.coverImage?.fileUrl}
                  category={overrideCategoryName ?? data?.category?.name}
                  title={data?.title}
                  date={data?.publishedAt ? formatDate(data.publishedAt, "MMM dd, yyyy") : "-"}
                />
                {(i + 1) % 9 === 0 && (
                  <div className="lg:col-span-3 md:col-span-2 pt-10 pb-14 last:pb-0">
                    <Banner
                      imageUrl="/images/test_banner.jpg"
                      title="Who can show you around better than a local?"
                      buttonLabel="Let’s find yours"
                      icon={<ArrowUpRightIcon className="h-6 w-6 stroke-3" />}
                    />
                  </div>
                )}
              </React.Fragment>
            ))
          )}
        </div>
      </div>
      <Banner
        icon={<ArrowUpRightIcon className="h-6 w-6 stroke-3" />}
        classNames="max-h-[480px]"
        rounded={false}
        textPosition="left"
        imageUrl="/images/test_banner.jpg"
        title="Who can show you around better than a local?"
        buttonLabel="Let’s find yourss!"
      />
    </>
  );
}
