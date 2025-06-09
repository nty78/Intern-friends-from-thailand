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
    if (!data?.detail || !data.articleContentImages) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(data.detail, "text/html");

    const images = doc.querySelectorAll("img[data-id]");
    images.forEach((img) => {
      const dataId = img.getAttribute("data-id");
      const match = data.articleContentImages.find((item: any) => String(item.positionId) === dataId);
      if (match) {
        img.setAttribute("src", match.fileUrl);
      }
    });

    setDetailHtml(doc.body.innerHTML);
  }, [data?.detail, data?.articleContentImages]);

  const _getArticle = async (slug: string) => {
    const res = await ArticleFacade.get(slug);
    const articleData = res.data;
    const related = await ArticleFacade.searchRelated({
      articleId: articleData?.id,
      articleCategoryId: articleData?.articleCategory?.id,
      limit: 5,
    });

    setData(articleData);
    setRelateds(related.data.data);
  };

  return (
    <>
      <div className="relative w-full aspect-[4/3] md:aspect-[16/9] max-h-[700px] min-h-64">
        <ImageComponent
          src={isMobile ? data?.articleCoverImage?.imageThumbnailUrls : data?.articleCoverImage?.fileUrl}
          alt={data?.title || "Article cover image"}
          classNames="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex flex-col items-start md:items-center justify-end md:justify-center  text-white text-left bg-black/40 px-4 py-8 md:py-16 md:px-16 lg:px-56 ">
          <div className="md:w-7xl md:px-10 flex flex-col md:items-center">
            <p className="footnote md:hidden text-white bg-black rounded-md py-1 px-2 mb-2 w-fit">
              {data?.articleCategory?.name}
            </p>
            <h3 className="line-clamp-2 md:text-center">{data?.title}</h3>
            <p className=" hidden md:block line-clamp-1 text-center">{data?.subtitle}</p>
            <p className="footnote hidden md:block text-white bg-black rounded-md py-1 px-2 mt-2 w-fit">
              {data?.articleCategory?.name}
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
            <span className="text-primary">{data?.title}</span>
          </p>
          <p className="footnote !font-light text-black/50 ">
            {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
          </p>
          <div className="py-16" dangerouslySetInnerHTML={{ __html: detailHtml }} />
          <div className="flex space-x-2 space-y-2 flex-wrap">
            {data?.articleKeywords.map((data: any, i: number) => (
              <Button
                key={i}
                label={data?.articleKeyword?.keyword}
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
            {relateds.map((related, i) => (
              <Link key={i} href={related.slug ? `/articles/${related.slug}` : ""}>
                <div className="py-4 flex space-x-4">
                  <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-28 h-28 flex-none">
                    <ImageComponent
                      src={
                        isMobile ? related?.articleCoverImage?.imageThumbnailUrls : related?.articleCoverImage?.fileUrl
                      }
                      alt={related?.title || "Related article cover image"}
                      classNames="object-cover"
                    />
                  </div>
                  <div className="space-y-2 grow">
                    <p className="caption-2 !font-medium text-white bg-black rounded-md px-2 py-1 w-fit">
                      {related?.articleCategory?.name}
                    </p>
                    <p className="body !font-bold line-clamp-1">{related.title}</p>
                    <p className="caption-1 text-black/50">
                      {related?.createdAt ? formatDate(related?.createdAt, "MMM dd, yyyy") : "-"}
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
