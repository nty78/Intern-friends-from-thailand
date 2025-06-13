"use client";
import { ChevronRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Banner from "@/shared/components/Banner";
import Button from "@/shared/components/Button";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import { ArticleFacade } from "@/services/facade/article.facade";
import { formatDate } from "@/utils/dateUtil";
import ImageComponent from "@/shared/components/Image";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { Skeleton } from "@mui/material";

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [data, setData] = useState<any>();
  const [detailHtml, setDetailHtml] = useState<string>("");
  const [relateds, setRelateds] = useState<any[]>([]);
  const width = useWindowWidth();
  const isMobile = width < 768;

  useEffect(() => {
    _getArticle(slug);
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

  const _getArticle = async (slug: string) => {
    const res = await ArticleFacade.get(slug);
    const articleData = res.data;
    const related = await ArticleFacade.searchRelated({
      articleId: articleData?.id,
      categoryId: articleData?.category?.id,
      limit: 5,
    });

    setData(articleData);
    setRelateds(related.data.data);
  };

  return (
    <>
      <div className="relative w-full aspect-[4/3] md:aspect-[16/9] max-h-[700px] min-h-64">
        <ImageComponent
          src={isMobile ? data?.coverImageMobile?.fileUrl : data?.coverImage?.fileUrl}
          alt={data?.title || "Article cover image"}
          classNames="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex flex-col items-start md:items-center justify-end md:justify-center  text-white text-left bg-black/40 px-4 py-8 md:py-16 md:px-16 lg:px-56 ">
          <div className="md:w-7xl md:px-10 flex flex-col md:items-center">
            <p className="footnote md:hidden text-white bg-black rounded-md py-1 px-2 mb-2 w-fit">
              {data?.category?.name}
            </p>
            <h3 className="line-clamp-2 md:text-center">{data?.title}</h3>
            <p className=" hidden md:block line-clamp-1 text-center">{data?.subtitle}</p>
            <p className="footnote hidden md:block text-white bg-black rounded-md py-1 px-2 mt-2 w-fit">
              {data?.category?.name}
            </p>
          </div>
        </div>
      </div>
      <div className="container lg:flex lg:space-x-10">
        <div className="grow">
          <p className="callout flex items-center mb-4">
            <Link href={"/articles"}>Article</Link>
            <span className="mx-1">
              <ChevronRightIcon className="w-4 h-4" />
            </span>
            {data ? <span className="text-primary">{data?.title}</span> : <Skeleton variant="text" width="50%" />}
          </p>
          <p className="footnote !font-light text-black/50 ">
            {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
          </p>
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
          <h5 className="py-6 border-b border-gray-300">Related Articles</h5>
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
