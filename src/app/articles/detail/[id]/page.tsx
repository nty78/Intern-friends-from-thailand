import { ChevronRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Banner from "@/shared/components/Banner";
import Button from "@/shared/components/Button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Metadata } from "next";

interface PageProps {
  params: {
    id: string;
  };
}

type Tag = {
  label: string;
  link: string;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Article ${id}`,
    description: "Explaining every wellness buzzword from the show.",
  };
}

export default async function page({ params }: PageProps) {
  const { id } = await params;
  const tags: Tag[] = [
    {
      label: "Entertainment",
      link: "#",
    },
    {
      label: "HBO",
      link: "#",
    },
    {
      label: "Lisa",
      link: "#",
    },
    {
      label: "Koh Samui",
      link: "#",
    },
    {
      label: "Sea",
      link: "#",
    },
    {
      label: "Island",
      link: "#",
    },
    {
      label: "Resort",
      link: "#",
    },
    {
      label: "Entertainment",
      link: "#",
    },
    {
      label: "HBO",
      link: "#",
    },
    {
      label: "Lisa",
      link: "#",
    },
    {
      label: "Koh Samui",
      link: "#",
    },
    {
      label: "Sea",
      link: "#",
    },
    {
      label: "Island",
      link: "#",
    },
    {
      label: "Resort",
      link: "#",
    },
  ];

  return (
    <>
      <div className="relative w-full aspect-[4/3] md:aspect-[16/9] max-h-[700px] min-h-64">
        <Image
          src="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
          alt="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
          fill
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex flex-col items-start md:items-center justify-end md:justify-center  text-white text-left bg-black/40 px-4 py-16 md:px-16 lg:px-56">
          <p className="md:hidden text-white bg-black rounded-md p-1 mb-2 text-sm">Entertainment</p>
          <h2 className="line-clamp-2 md:text-center">
            The White Lotus Season 1: Explaining Every Wellness Buzzword on the Show So Far
          </h2>
          <p className="hidden md:block text-xs md:text-lg line-clamp-1">
            {"We're at a full-blown wellness resort this time around, and there are a few terms to know."}
          </p>
          <p className="hidden md:block text-white bg-black rounded-md p-1 mt-2 text-sm">Entertainment</p>
        </div>
      </div>
      <div className="container lg:flex lg:space-x-10">
        <div className="grow">
          <p className="flex items-center text-sm font-light mb-4">
            <Link href={"/articles"}>Article</Link>
            <span className="mx-1">
              <ChevronRightIcon className="w-4 h-4" />
            </span>
            <span className="text-primary">{`White Lotus Season ${id}`}</span>
          </p>
          <p className="!text-sm !font-light text-black/50 ">March 11, 2025</p>
          <p className="py-16 !text-lg leading-relaxed">
            {`Well, well, well – we’ve checked into The White Lotus season three and found ourselves at a
            full-blown wellness resort. The previous two properties on Maui and Sicily had spas, sure, but
            this Thailand outpost takes it to another level with health mentors, personalised regimens, and digital
            detox bags for mobile phones. Fear not, for much else remains the same – such as the deluge of drinking, the
            painful interactions between staff and guests, and the uber-luxurious lodgings that override viewers’
            critical consideration of the show's morally ambiguous characters (played this time around by the likes of
            Parker Posey, Walton Goggins, and Carrie Coon) and leave them saying, “I want to go there.” Somebody, again,
            is dead. Although the body floating in the shallows of the spa resort's pond in the opening scene suggests
            they didn’t asphyxiate in a malfunctioning sensory deprivation tank. After parsing all the questions that
            the premiere raises (Top of mind: is the fruit of the poisonous pong pong tree the real killer, and the
            gunshots a mere red herring?) we’ve decided to take a beat to unpack all the wellness buzzwords that feature
            in episode one.`}
          </p>
          <div className="overflow-hidden relative w-full aspect-[16/9] rounded-xl">
            <Image
              src="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
              alt="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
              fill
              className="object-cover"
            />
          </div>
          <p className="!text-base !font-light">
            {`The Ratliff progeny look on in disbelief as Pam informs them of their villa's lack of Wi-Fi Fabio Lovino/HBO`}
          </p>
          <div className="py-16">
            <h2 className="mb-4">Digital detox</h2>
            <p className="!text-lg !leading-relaxed">
              {`When Lochlan Ratliff (Sam Nivola), the youngest member of the wealthy North Carolina Ratliff clan, asks
              health mentor Pam (Morgana O'Reilly) for the wifi password, she responds, “The hotel is a digital detox
              area – focus on being present, and each other, and self-care,” before adding in response to near-unanimous
              upset, “It’s optional.” Indeed, signs marking phones with a circle and an X are often pointed to when a
              guest (not infrequently) takes a call or text in the dining room, but not once does a staff member swoop
              in to correct the behaviour. This is in keeping with the largely lax real-life digital detox policies at
              comparable properties, where guests opt-in and out of the no phones policy at will. Condé Nast Traveller's
              senior features editor Rebecca Misner says, “It seems less of a formalised offering. I've seen no phone
              zones at resort pools. Of course, most spas ask you don't have your phone with you.” One such case? The
              signal-blocking phone bag offered to writer Kelsey Eisen during her Burnout Recovery Journey at Sanctuary
              Beach Resort in Monterey Bay, California. Traveller contributor Maria Yagoda, meanwhile, can only recall
              one time that she felt like the no phone policy was mandatory, and that was at Iceland’s The Retreat at
              Blue Lagoon: “That’s the only place I actually left my phone in the spa locker because I was scared I was
              going to get in trouble – which is agonising because it's so beautiful [there]. They have a system where
              you can ask the staff to take a photo of you on their phones and they'll send it to you later. Which also
              sucks because as we all know, random strangers take the worst photos of us and almost never get the shot.”`}
            </p>
          </div>
          <div className="pb-16">
            <h2 className="mb-4">Personalised wellness regimens</h2>
            <p className="!text-lg !leading-relaxed">
              {`Immediately after the detox exchange, Pam segues into her spiel about how the Ratliffs won’t even have
              time to be bored on account of the busy schedule they’ll have “based on [their] own personal goals” and a
              biometrics test. Posey's Victoria Raitliff replies, “I don’t want to take a test. Is it complicated?
              We’re jet-lagged…” to which Pam responds, “We get a whole bunch of data, and I take those results and
              create a personal plan that best suits your needs.” At this point, it would be accurate to describe
              personalised regimens established through biometric testing (the quick measurement of such quantities as
              weight and blood pressure, with various levels of high-tech dress-up) as ubiquitous at luxury spa resorts.
              I don’t say this simply because, during my stay at The Ranch Hudson Valley, I sat inside an egg-shaped pod
              that shot highly pressurised air at my speedo-clad body to assess my body fat percentage. When asked,
              Misner rattles off a laundry list of properties doing something similar in this vein: “1 Hotel Hanalei Bay
              has a whole medi arm, Sensei, SHA, Zulal Wellness Resort by Chiva Som, Canyon Ranch, various Four Seasons,
              and then quite a few medi spas in Europe like Lanserhof and Chenot.`}
            </p>
          </div>
          <div className="overflow-hidden relative w-full aspect-[16/9] rounded-xl">
            <Image
              src="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
              alt="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
              fill
              className="object-cover"
            />
          </div>
          <p className="!text-base !font-light">
            {`The Ratliff progeny look on in disbelief as Pam informs them of their villa's lack of Wi-Fi Fabio Lovino/HBO`}
          </p>
          <div className="py-16">
            <h2 className="mb-4">Personalised wellness regimens</h2>
            <p className="!text-lg leading-relaxed">
              {`Immediately after the detox exchange, Pam segues into her spiel about how the Ratliffs won’t even have
              time to be bored on account of the busy schedule they’ll have “based on [their] own personal goals” and a
              biometrics test. Posey's Victoria Raitliff replies, “I don’t want to take a test. Is it complicated?
              We’re jet-lagged…” to which Pam responds, “We get a whole bunch of data, and I take those results and
              create a personal plan that best suits your needs.” At this point, it would be accurate to describe
              personalised regimens established through biometric testing (the quick measurement of such quantities as
              weight and blood pressure, with various levels of high-tech dress-up) as ubiquitous at luxury spa resorts.
              I don’t say this simply because, during my stay at The Ranch Hudson Valley, I sat inside an egg-shaped pod
              that shot highly pressurised air at my speedo-clad body to assess my body fat percentage. When asked,
              Misner rattles off a laundry list of properties doing something similar in this vein: “1 Hotel Hanalei Bay
              has a whole medi arm, Sensei, SHA, Zulal Wellness Resort by Chiva Som, Canyon Ranch, various Four Seasons,
              and then quite a few medi spas in Europe like Lanserhof and Chenot.`}
            </p>
          </div>
          <div className="flex space-x-2 space-y-2 flex-wrap">
            {tags.map((data, i) => (
              <Button
                key={i}
                label={data.label}
                size="small"
                tone="light"
                shape="rounded"
                impact="outlined"
                classNames="!px-2 !py-0 !text-xs !h-6 !font-normal"
              />
            ))}
          </div>
        </div>
        <div className="min-w-96 h-fit sticky top-0">
          <h2 className="py-6 border-b border-gray-300">Related Articles</h2>
          <div className="flex flex-col divide-y divide-gray-200">
            {Array.from({ length: 5 }).map((_, i) => (
              <Link key={i} href={"#"}>
                <div className="py-4 flex space-x-4">
                  <div className="overflow-hidden relative aspect-[16/9] rounded-lg w-24 h-24">
                    <Image
                      src="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
                      alt="https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1 grow">
                    <p className="text-white bg-black rounded-md p-1 text-xs w-fit">Entertainment</p>
                    <p className="text-base font-bold line-clamp-1">15 exotic fruits to try in Thailand</p>
                    <p className="text-xs font-normal text-black/50">March 11, 2025</p>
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
        imageUrl="https://s3-alpha-sig.figma.com/img/1102/3bdc/52fab95707301aafd701bc1d422b562a?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=QXBf4kOtstYhixXVKvV-wLCdPtiWsVtLaLP5OXczFtCMVfzkiF1BK08~JnS0WpmvJ-80luNPk2PWsakQkoUY-N1AiU~q4fA~sNYSTeHo45vTFjs8oKtJqyS5-d-kX0kaB6sDkvpGK6W6LKMZafLFGtn0PNDaE54RfNYwRC1afUJHPwssFAu41Y3u3AW~CF-kY0VrnAQ59TugkudswO7Vp4XRwfRqI9ywhBRtOUujdRNMREXtAaWCeIo6pFxJ~P8Xy1vJIDuULl2rluTN1067RnXqcbA2vCeTGne07hcZcuenrE82ljHmJKKEbfhjVPhnYH1WhOq8BIyXxydaT1w1VA__"
        title="Who can show you around better than a local?"
        buttonLabel="Let’s find yourss!"
      />
    </>
  );
}
