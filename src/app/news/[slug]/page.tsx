"use client";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { NewsFacade } from "@/services/facade/news.facade";
import Banner from "@/shared/components/Banner";
import Button from "@/shared/components/Button";
import ImageComponent from "@/shared/components/Image";
import { formatDate } from "@/utils/dateUtil";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [data, setData] = useState<any>();
  const [detailHtml, setDetailHtml] = useState<string>("");
  const [relateds, setRelateds] = useState<any[]>([]);
  const width = useWindowWidth();
  const isMobile = width < 768;

  useEffect(() => {
    _getNews(slug);
  }, [slug]);

  useEffect(() => {
    if (!data?.detail || !data.newsContentImages) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(data.detail, "text/html");

    const images = doc.querySelectorAll("img[data-id]");
    images.forEach((img) => {
      const dataId = img.getAttribute("data-id");
      const match = data.newsContentImages.find((item: any) => String(item.positionId) === dataId);
      if (match) {
        img.setAttribute("src", match.fileUrl);
      }
    });

    setDetailHtml(doc.body.innerHTML);
  }, [data?.detail, data?.articleContentImages]);

  const _getNews = async (slug: string) => {
    const res = await NewsFacade.get(slug);
    const newsData = res.data;
    const related = await NewsFacade.searchRelated({
      articleId: newsData?.id,
      articleCategoryId: newsData?.newsCategory?.id,
      limit: 5,
    });
    setData(newsData);
    setRelateds(related.data.data);
  };

  return (
    <>
      <div className="container">
        <div className="pb-20">
          <p className="callout flex items-center mb-12">
            <Link href={"/news"}>News Update</Link>
            <span className="mx-1">/</span>
            <span className="text-primary">{data?.newsCategory?.name}</span>
          </p>
          <div className="flex flex-col space-y-2">
            <p className="footnote text-white bg-black rounded-md py-1 px-2 w-fit">{data?.newsCategory?.name}</p>
            <h3 className="break-words whitespace-normal">{data?.title}</h3>
            <p className="footnote !font-light text-black/50">
              {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
            </p>
          </div>
        </div>
        <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-full h-[675px] flex-none">
          <ImageComponent
            src={isMobile ? data?.newsCoverImage?.imageMediumUrls : data?.newsCoverImage?.fileUrl}
            alt={data?.title || "Related news cover image"}
          />
        </div>
        <div className="lg:flex lg:space-x-10">
          <div className="grow">
            <div className="py-16" dangerouslySetInnerHTML={{ __html: detailHtml }} />
            <div className="flex space-x-2 space-y-2 flex-wrap">
              {data?.newsKeywords.map((data: any, i: number) => (
                <Button
                  key={i}
                  label={data?.newsKeyword?.keyword}
                  size="small"
                  tone="light"
                  shape="rounded"
                  impact="outlined"
                  classNames="caption-1 !px-2 !py-0 !h-6 !font-normal"
                />
              ))}
            </div>
          </div>
          <div className="min-w-96 h-fit sticky top-0">
            <h5 className="py-6 border-b border-gray-300">Related News</h5>
            <div className="flex flex-col divide-y divide-gray-200">
              {relateds.map((related, i) => (
                <Link key={i} href={related.slug ? `/news/${related.slug}` : ""}>
                  <div className="py-4 flex space-x-4">
                    <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                      <ImageComponent
                        src={isMobile ? related?.newsCoverImage?.imageThumbnailUrls : related?.newsCoverImage?.fileUrl}
                        alt={related?.title || "Related article cover image"}
                        classNames="object-cover"
                      />
                    </div>
                    <div className="space-y-2 grow">
                      <p className="caption-2 !font-medium text-white bg-black rounded-md px-2 py-1 w-fit">
                        {related?.newsCategory?.name}
                      </p>
                      <p className="body !font-bold line-clamp-1">{related?.title}</p>
                      <p className="caption-1 text-black/50">
                        {related?.publishedAt ? formatDate(related?.publishedAt, "MMM dd, yyyy") : "-"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Banner
        icon={<ArrowUpRightIcon className="h-8 w-8 stroke-3" />}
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
