"use client";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { NewsFacade } from "@/services/facade/news.facade";
import Banner from "@/shared/components/Banner";
import Button from "@/shared/components/Button";
import ImageComponent from "@/shared/components/Image";
import { formatDate } from "@/utils/dateUtil";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { Skeleton } from "@mui/material";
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
    if (!data?.detail || !data.contentImages) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(data.detail, "text/html");

    const images = doc.querySelectorAll("img[data-id]");
    images.forEach((img) => {
      const dataId = img.getAttribute("data-id");
      const match = data.contentImages.find((item: any) => String(item.positionId) === dataId);
      if (match) {
        img.setAttribute("src", match.fileUrl);
      }
    });

    setDetailHtml(doc.body.innerHTML);
  }, [data?.detail, data?.contentImages]);

  const _getNews = async (slug: string) => {
    const res = await NewsFacade.get(slug);
    const newsData = res.data;
    const related = await NewsFacade.searchRelated({
      newsId: newsData?.id,
      categoryId: newsData?.category?.id,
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
            {data ? <span className="text-primary">{data?.title}</span> : <Skeleton width="20%" height={20} />}
          </p>
          {data ? (
            <div className="flex flex-col space-y-2">
              <p className="footnote text-white bg-black rounded-md py-1 px-2 w-fit">{data?.category?.name}</p>
              <h3 className="break-words whitespace-normal">{data?.title}</h3>
              <p className="footnote !font-light text-black/50">
                {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
              </p>
            </div>
          ) : (
            <>
              <Skeleton width="10%" height={20} />
              <Skeleton width="95%" height={50} />
              <Skeleton width="20%" height={20} />
            </>
          )}
        </div>
        <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-full h-[675px] flex-none">
          <ImageComponent
            src={isMobile ? data?.coverImageMobile?.fileUrl : data?.coverImage?.fileUrl}
            alt={data?.title || "Related news cover image"}
          />
        </div>
        <div className="lg:flex lg:space-x-10">
          <div className="grow">
            <div className="py-16">
              {data ? (
                <div dangerouslySetInnerHTML={{ __html: detailHtml }} />
              ) : (
                <>
                  <Skeleton width="100%" height={30} />
                  <Skeleton width="95%" height={20} />
                  <Skeleton width="90%" height={20} />
                  <Skeleton width="80%" height={20} />
                </>
              )}
            </div>
            <div className="flex space-x-2 space-y-2 flex-wrap">
              {data?.keywords.map((data: any, i: number) => (
                <Button
                  key={i}
                  label={data?.keyword?.keyword}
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
              {!relateds || relateds.length === 0
                ? Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="py-4 flex space-x-4">
                      <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                        <Skeleton variant="rectangular" width="100%" height="100%" />
                      </div>
                      <div className="space-y-2 grow">
                        <Skeleton variant="text" width="40%" height={20} />
                        <Skeleton variant="text" width="90%" height={24} />
                        <Skeleton variant="text" width="30%" height={18} />
                      </div>
                    </div>
                  ))
                : relateds.map((related, i) => (
                    <Link key={i} href={related.slug ? `/news/${related.slug}` : ""}>
                      <div className="py-4 flex space-x-4">
                        <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                          <ImageComponent
                            src={isMobile ? related?.coverImageMobile?.fileUrl : related?.coverImage?.fileUrl}
                            alt={related?.title || "Related article cover image"}
                            classNames="object-cover"
                          />
                        </div>
                        <div className="space-y-2 grow">
                          <p className="caption-2 !font-medium text-white bg-black rounded-md px-2 py-1 w-fit">
                            {related?.category?.name}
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
