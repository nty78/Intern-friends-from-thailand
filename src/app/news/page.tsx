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
    const body = { limit, page: 1 };
    const res = await NewsFacade.search(body);
    const allNews = res.data.data;
    setHighlightNews(allNews.slice(0, 4));
    setOtherNews(allNews.slice(4));
    setDefaultNews(allNews.slice(4));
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

  return (
    <div>
      <div className="container">
        <div className="flex flex-col">
          <div className="flex flex-col items-center">
            <h1 className="!text-[88px]">News / Promotions</h1>
            <h5 className="!font-normal">Get the latest updates for your trip to Thailand.</h5>
          </div>
          <div className="grid grid-cols-4 grid-rows-3 gap-4 h-[800px] my-16">
            {items.map((item, idx) => {
              const data = highlightNews[idx];
              return (
                <Link
                  key={idx}
                  href={`news/${data?.slug}`}
                  className={`overflow-hidden group relative ${item.span} rounded-2xl`}>
                  <ImageComponent
                    src={isMobile ? data?.newsCoverImage?.imageThumbnailUrls : data?.newsCoverImage?.fileUrl}
                    alt={data?.slug}
                    classNames="object-cover group-hover:scale-125 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left bg-black/40 p-8">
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
            <div className="flex md:hidden w-fit grow justify-end">
              <Search classNames="flex-none" icon={true} isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
            </div>
          </div>
          <div className="mt-5 lg:mt-7 flex items-center justify-between">
            <div className="flex space-x-2 grow border-r border-gray-300">
              {categorys.map((category, i) => (
                <Button
                  key={i}
                  classNames="w-auto"
                  label={<p className="line-clamp-1 !font-normal !text-sm">{category.name}</p>}
                  impact={newsCategoryId === category.id ? "bold" : "outlined"}
                  size="small"
                  shape="pill"
                  tone={newsCategoryId === category.id ? "primary" : "light"}
                  onClick={() => handleCategoryClick(category)}
                />
              ))}
            </div>
            <div className="hidden md:block pl-4">
              <Search classNames="flex-none" />
            </div>
          </div>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 h-">
          {otherNews.map((otherNew, i) => (
            <React.Fragment key={i}>
              {isMobile ? (
                <div>test</div>
              ) : (
                <BlogCard
                  classNames="[&_>div:first-child]:h-80"
                  href={otherNew?.slug ? `news/${otherNew?.slug}` : ""}
                  imageUrl={isMobile ? otherNew?.newsCoverImage?.imageThumbnailUrls : otherNew?.newsCoverImage?.fileUrl}
                  category={overrideCategoryName ?? otherNew?.newsCategory?.name}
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
          ))}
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
