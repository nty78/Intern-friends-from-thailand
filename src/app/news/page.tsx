"use client";
import Banner from "@/shared/components/Banner";
import BlogCard from "@/shared/components/BlogCard";
import Button from "@/shared/components/Button";
import Search from "@/shared/components/Search";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";
import React, { useEffect, useRef, useState } from "react";
import { formatDate } from "@/utils/dateUtil";
import Link from "next/link";
import { NewsFacade } from "@/services/facade/news.facade";
import ImageComponent from "@/shared/components/Image";
import { useWindowWidth } from "@/hook/useWindowWidth";
import HeaderSections from "@/shared/components/HeaderSections";
import { SwiperOptions } from "swiper/types";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import BlogCardSkeleton from "@/shared/components/BlogCardSkeleton";
import { Skeleton } from "@mui/material";
import HeaderSectionsSkeleton from "@/shared/components/HeaderSectionsSkeleton";
import SwiperComponent from "@/shared/components/Swiper";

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
  const [hasMounted, setHasMounted] = useState(false);
  const [isLoadingNews, setIsLoadingNews] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [highlightNews, setHighlightNews] = useState<any[]>([]);
  const [otherNews, setOtherNews] = useState<any[]>([]);
  const [categorys, setCategorys] = useState<any[]>([]);
  const [newsCategoryId, setNewsCategoryId] = useState<string | null>(null);
  const [overrideCategoryName, setOverrideCategoryName] = useState<string | null>(null);
  const [defaultNews, setDefaultNews] = useState<any[]>([]);
  const width = useWindowWidth();
  const isMobile = width < 768;
  const limit = 30;
  const searchRef = useRef<HTMLDivElement>(null);
  const items = [
    { span: "row-span-3 col-span-2", tag: "h4" },
    { span: "row-span-2 col-span-2", tag: "h5" },
    { span: "col-span-1", tag: "p" },
    { span: "col-span-1", tag: "p" },
  ];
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
    setHasMounted(true);
  }, []);

  useEffect(() => {
    _searchNews();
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

  const _searchNews = async () => {
    setIsLoadingNews(true);
    try {
      const body = { limit, page: 1 };
      const res = await NewsFacade.search(body);
      const allNews = res.data.data;
      setHighlightNews(allNews.slice(0, 4));
      setOtherNews(allNews.slice(4));
      setDefaultNews(allNews.slice(4));
    } catch (e) {
      console.error(e);
      setOtherNews([]);
    } finally {
      setIsLoadingNews(false);
    }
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

    const res = await NewsFacade.searchCategory(body);
    setCategorys(res.data.data);
  };

  const handleCategoryClick = (category: any) => {
    if (newsCategoryId === category.id) {
      setOtherNews(defaultNews);
      setNewsCategoryId(null);
      setOverrideCategoryName(null);
    } else {
      const highlightIds = highlightNews.map((news) => news.id);
      const filtered = (category.news || []).filter((news: any) => !highlightIds.includes(news.id));
      setOtherNews(filtered || []);
      setNewsCategoryId(category.id);
      setOverrideCategoryName(category.name);
    }
  };

  if (!hasMounted) return null;

  return (
    <div>
      <div className="container">
        <div className="flex flex-col">
          <div className="flex flex-col">
            <h1 className="md:!text-6xl lg:!text-[88px]">News / Promotions</h1>
            <h5 className="!text-lg sm:!text-[28px] md:!text-[32px] !font-normal">
              Get the latest updates for your trip to Thailand.
            </h5>
          </div>
          <div className="block md:hidden">
            {highlightNews && highlightNews.length > 0 ? (
              <HeaderSections data={highlightNews} config={configPreview} />
            ) : (
              <HeaderSectionsSkeleton />
            )}
          </div>
          <div className="hidden md:grid grid-cols-4 grid-rows-3 gap-4 h-[800px] my-16">
            {items.map((item, idx) => {
              const data = highlightNews[idx];
              return (
                <Link
                  key={idx}
                  href={`news/${data?.slug}`}
                  className={`overflow-hidden group relative ${item.span} rounded-2xl`}>
                  <ImageComponent
                    src={isMobile ? data?.coverImageMobile?.fileUrl : data?.coverImage?.fileUrl}
                    alt={data?.slug}
                    classNames="object-cover group-hover:scale-125 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left p-8 bg-gradient-to-t from-black/75 via-black/45 to-transparent">
                    {React.createElement(
                      item.tag,
                      { className: `${item.tag === "p" ? "body !font-bold" : "!font-bold"} line-clamp-3` },
                      data?.title
                    )}
                    <p className={`${item.tag === "p" ? "footnote !font-light" : "body"} line-clamp-1 text-zinc-400`}>
                      {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="sticky top-0 z-10 bg-white py-6">
          <div className="flex items-center" ref={searchRef}>
            {isSearchOpen === false && <h5>Lastset News</h5>}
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
                      <p className={`footnote ${newsCategoryId === category.id ? "!text-white" : "!text-black"}`}>
                        {category.name}
                      </p>
                    }
                    impact={newsCategoryId === category.id ? "bold" : "outlined"}
                    size="small"
                    shape="pill"
                    tone={newsCategoryId === category.id ? "primary" : "light"}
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
        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {isLoadingNews ? (
            Array.from({ length: isMobile ? 4 : 8 }).map((_, i) =>
              isMobile ? (
                <div className="py-4 flex space-x-4" key={i}>
                  <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                    <Skeleton
                      variant="rectangular"
                      width="100%"
                      height="100%"
                      className="!absolute inset-0 rounded-lg"
                    />
                  </div>
                  <div className="space-y-2 grow">
                    <Skeleton variant="rounded" width={80} height={24} />
                    <Skeleton variant="text" width="90%" height={20} />
                    <Skeleton variant="text" width="60%" height={16} />
                  </div>
                </div>
              ) : (
                <BlogCardSkeleton key={i} />
              )
            )
          ) : otherNews.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 py-12 text-2xl">ไม่มีข่าวที่จะแสดง</div>
          ) : (
            otherNews.map((otherNew, i) => (
              <React.Fragment key={i}>
                {isMobile ? (
                  <Link href={otherNew?.slug ? `/news/${otherNew.slug}` : ""}>
                    <div className="py-4 flex space-x-4">
                      <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                        <ImageComponent
                          src={isMobile ? otherNew?.coverImageMobile?.fileUrl : otherNew?.coverImage?.fileUrl}
                          alt={otherNew?.title || "Related article cover image"}
                          classNames="object-cover"
                        />
                      </div>
                      <div className="space-y-2 grow">
                        <p className="caption-2 !font-medium text-white bg-black rounded-md px-2 py-1 w-fit">
                          {otherNew?.category?.name}
                        </p>
                        <p className="body !font-bold line-clamp-1">{otherNew.title}</p>
                        <p className="caption-1 text-black/50">
                          {otherNew?.createdAt ? formatDate(otherNew?.createdAt, "MMM dd, yyyy") : "-"}
                        </p>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <BlogCard
                    classNames="[&_>div:first-child]:h-80"
                    href={otherNew?.slug ? `/news/${otherNew?.slug}` : ""}
                    imageUrl={isMobile ? otherNew?.coverImageMobile?.fileUrl : otherNew?.coverImage?.fileUrl}
                    category={overrideCategoryName ?? otherNew?.category?.name}
                    title={otherNew?.title}
                    date={otherNew?.publishedAt ? formatDate(otherNew?.publishedAt, "MMM dd, yyyy") : "-"}
                  />
                )}
                {(i + 1) % (isMobile ? 8 : 12) === 0 && (
                  <div className="lg:col-span-4 md:col-span-3 sm:col-span-2 pt-10 pb-14 last:pb-0">
                    <Banner
                      imageUrl="/images/test_supBanner.jpg"
                      title="Who can show you around better than a local?"
                      buttonLabel="Let’s find yours"
                      icon={<ArrowUpRightIcon className="h-8 w-8 stroke-3" />}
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
    </div>
  );
}
