"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { TextField, MenuItem, TextFieldProps } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { experinceFacade } from "@/services/facade/experience.facade";

const RoundedTextField = (props: TextFieldProps) => (
  <TextField
    {...props}
    variant="outlined"
    fullWidth
    sx={{
      backgroundColor: "#fff",
      borderRadius: "9999px",
      "& .MuiOutlinedInput-root": {
        borderRadius: "9999px",
        backgroundColor: "#fff",
        "& fieldset": {
          borderColor: "#D1D5DB",
          borderWidth: 1,
        },
        "&:hover fieldset": {
          borderColor: "#9CA3AF",
        },
        "&.Mui-focused fieldset": {
          borderColor: "#3B82F6",
          borderWidth: 2,
        },
      },
      "& .MuiInputBase-input": {
        padding: "10px 20px",
        color: "#000",
      },
    }}
  />
);

function Page({ openPopup }: { openPopup: () => void }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    province: "",
    email: "",
    social: {
      facebook: "",
      instagram: "",
      line: "",
      tiktok: "",
      youtube: "",
    },
    recommendation: "",
    roles: {} as Record<string, boolean>,
  });

  const [provinces, setProvinces] = useState<string[]>([]);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const res = await fetch(
          "https://raw.githubusercontent.com/earthchie/jquery.Thailand.js/master/jquery.Thailand.js/database/raw_database/raw_database.json"
        );
        const data = await res.json();
        const provinceSet = new Set<string>();
        data.forEach((item: any) => {
          if (item?.province) {
            provinceSet.add(item.province.trim());
          }
        });
        setProvinces(Array.from(provinceSet).sort());
      } catch (err) {
        console.error("Failed to fetch provinces:", err);
      }
    };

    fetchProvinces();
  }, []);

  const updateSocial = (key: keyof typeof form.social, value: string) => {
    setForm((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        [key]: value,
      },
    }));
  };

  const toggleRole = (role: string) => {
    setForm((prevForm) => {
      const updatedRoles = { ...prevForm.roles };
      if (role in updatedRoles) {
        delete updatedRoles[role];
      } else {
        updatedRoles[role] = true;
      }
      return {
        ...prevForm,
        roles: updatedRoles,
      };
    });
  };

  const rolesList = [
    "Professional Tour guide (ไกด์นำเที่ยว)",
    "Travel buddy (เพื่อนเที่ยว)",
    "Driver (คนขับรถ)",
    "Photography / Videography (ช่างภาพ)",
    "Interpreters (ล่ามแปลภาษา)",
    "Shopping (Scouting) Assistance (ผู้ช่วยในการหาสินค้)",
    "Travel Assistance",
    "ETC. / อื่นๆ",
  ];

  const socialIcons: Record<string, string> = {
    facebook: "/icons/facebook.svg",
    instagram: "/icons/instagram.svg",
    line: "/icons/line.png",
    tiktok: "/icons/tiktok.svg",
    youtube: "/icons/youtube.svg",
  };

  const socialOrder: {
    key: keyof typeof form.social;
    label: string;
    icon: string;
  }[] = [
    { key: "line", label: "Line", icon: socialIcons.line },
    { key: "facebook", label: "Facebook Page", icon: socialIcons.facebook },
    { key: "instagram", label: "Instagram", icon: socialIcons.instagram },
    { key: "youtube", label: "Youtube Channel", icon: socialIcons.youtube },
    { key: "tiktok", label: "Tiktok Channel", icon: socialIcons.tiktok },
  ];

  const experienceSectionRef = useRef<HTMLDivElement>(null);

  const scrollToExperience = () => {
    experienceSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.phone || !form.province) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    let ip = "";
    let location = "";

    try {
      // ตัวอย่าง fetch ip จาก service ภายนอก (สามารถเปลี่ยนหรือข้ามก็ได้)
      const ipRes = await fetch("https://api.ipify.org?format=json");
      const ipData = await ipRes.json();
      ip = ipData.ip || "";

      // ตัวอย่าง fetch location จาก ip ด้วย ip-api.com (อาจใช้บริการอื่น)
      const locRes = await fetch(`http://ip-api.com/json/${ip}`);
      const locData = await locRes.json();
      if (locData.status === "success") {
        location = `${locData.lat},${locData.lon}`;
      }
    } catch (err) {
      console.warn("Failed to get IP or location:", err);
    }

    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      phoneNumber: form.phone,
      province: form.province,
      email: form.email || undefined,
      social: {
        line: form.social.line,
        facebook: form.social.facebook,
        instagram: form.social.instagram,
        youtube: form.social.youtube,
        tiktok: form.social.tiktok,
      },
      recommendation: form.recommendation,
      ip,
      location,
    };

    try {
      const res = await fetch(
        "https://fft-dev.absolute.co.th:8080/api/form/experience",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "local-guide-form",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      alert("ส่งใบสมัครเรียบร้อยแล้ว ขอบคุณครับ!");
      console.log(await res.json());

      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        province: "",
        email: "",
        social: {
          facebook: "",
          instagram: "",
          line: "",
          tiktok: "",
          youtube: "",
        },
        recommendation: "",
        roles: {},
      });
    } catch (err) {
      console.error("Submission failed:", err);
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล");
    }
  };

  return (
    <>
      {/* รูปด้านบนสุด */}
      <div className="relative w-full h-[1269px] overflow-hidden bg-gray-200">
        {/* 🔼 รูปภาพพื้นหลัง */}
        <Image
          src="/images/experience/1.jpg"
          alt="Top Banner"
          fill
          priority
          className="object-cover object-center"
        />

        {/* 🔽 ข้อความซ้อนบนภาพ */}
        <div className="absolute inset-0 flex items-start justify-center z-20 px-4 pt-[240px] pb-[768px]">
          <div className="text-white text-center">
            <h1 className="font-bold !text-[80px] leading-tight tracking-tight">
              เพิ่ม <span className="text-primary">ประสบการณ์</span> ที่คุณชอบ
              <br />
              กับ Friends from Thailand
            </h1>
            <p className="!text-[32px] sm:text-4xl md:text-[56px] leading-snug mt-6">
              Host Your Experience with Friends From Thailand
            </p>
          </div>
        </div>

        {/* 🔽 รูป 2.svg ซ้อนอยู่ขอบล่างของภาพพื้นหลัง */}
        <div className="absolute bottom-0 left-0 w-full z-30">
          <Image
            src="/images/experience/2.svg"
            alt="Bottom Decoration"
            width={1920}
            height={185}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>

      <div className="bg-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-semibold text-primary !text-[56px]">
            โอกาสสร้างรายได้กว่า
          </h2>
          <p className="!text-[128px] text-primary leading-none">฿60,000</p>
          <p className="!text-[64px] text-primary">ต่อเดือน</p>
        </div>

        <p className="mt-4 text-2xl text-gray-700">
          (ขึ้นอยู่กับความสามารถในการรับงาน จํานวนรอบ และ ประเภทบริการ)
        </p>

        <div className="flex justify-center">
          <button
            onClick={scrollToExperience}
            className="mt-[64px] mb-[76px] cursor-pointer"
          >
            <KeyboardArrowDownIcon style={{ fontSize: 48, color: "#4B5563" }} />
          </button>
        </div>
      </div>

      {/* 🔽 Section Experience */}
      <section
        ref={experienceSectionRef}
        className="bg-white py-20 px-4 text-center"
      >
        {/* 🔵 หัวข้อหลัก */}
        <h2 className="!text-[64px] sm:text-5xl font-bold">
          <span className="text-blue-600">Experience</span> คืออะไร?
        </h2>
        <p className="mt-4 text-black max-w-2xl mx-auto text-2xl sm:text-xl">
          Experience คือ ประสบการณ์ที่แตกต่างจากโปรแกรมเที่ยวทั่วไป
          <br />
          เป็นสิ่งที่คุณสามารถออกแบบได้เองจากสิ่งที่คุณชอบ
          <br />
          เพื่อให้นักท่องเที่ยวได้สัมผัสประสบการณ์ในการมาเที่ยวเมืองไทยได้ดีขึ้น
          เช่น...
        </p>

        {/* 🔵 รูปและคำอธิบาย 3 คอลัมน์ */}
        <div className="mt-[124px] grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* รูปที่ 1 */}
          <div className="flex flex-col items-center">
            <div className="w-80 h-80 rounded-full overflow-hidden">
              <Image
                src="/images/experience/3.png"
                alt="food experience"
                width={320}
                height={320}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-4 text-black">
              เดินเที่ยว เดินกินของอร่อยๆ
              <br />
              ในย่านคุณชอบ ผ่านประสบการณ์
              <br />
              ผ่านมุมมองในแบบของคุณ
            </p>
          </div>

          {/* รูปที่ 2 */}
          <div className="flex flex-col items-center">
            <div className="w-80 h-80 rounded-full overflow-hidden">
              <Image
                src="/images/experience/4.png"
                alt="art or sport experience"
                width={320}
                height={320}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-4 text-black">
              แชร์ทักษะ ความชอบของคุณ
              <br />
              เช่น การทำอาหาร งานศิลปะ หรือ
              <br />
              งานเต้น เพลงพราวเสน่ห์ไทย
            </p>
          </div>

          {/* รูปที่ 3 */}
          <div className="flex flex-col items-center">
            <div className="w-80 h-80 rounded-full overflow-hidden">
              <Image
                src="/images/experience/5.png"
                alt="transport experience"
                width={320}
                height={320}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-4 text-black">
              ทำกิจกรรมต่างๆ เช่น ปั่นจักรยาน
              <br />
              ล่องเรือ บวช หรือ แม้แต่เที่ยวกลางคืน
            </p>
          </div>
        </div>

        {/* 🔵 ข้อความปิดท้าย */}
        <p className="!mt-[104px] !mb-[186px] !text-[32px] sm:text-xl text-black font-medium">
          ไม่ว่าคุณจะอยู่ที่ไหน ทำอาชีพอะไร หรือมีความชอบแบบไหน
          <br />
          <span className="text-blue-600 font-bold">
            ถ้าคุณสื่อสารภาษาต่างประเทศได้ อยากเล่าเรื่อง
            <br />
            และแบ่งปันสิ่งที่คุณรักให้กับนักท่องเที่ยวจากทั่วโลก
          </span>
          <br />
          พร้อมสร้างรายได้ไปในการเฉพาะของคุณ
          <br />
          ติดต่อเรา แล้วมาเปิดประสบการณ์ใหม่ไปด้วยกัน!
        </p>
      </section>

      <div className="relative">
        {/* BG image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/experience/6.jpg" // ✅ เปลี่ยน path ตามภาพของคุณ
            alt="Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Form container */}
        <div className="py-20 px-6 md:px-20 lg:px-40">
          {/* Heading */}
          <div className="relative mx-auto mb-[10px] w-fit">
            <h2 className="text-4xl font-bold text-primary relative z-10 text-center">
              สมัครเลย!
            </h2>
          </div>

          <p className="text-center text-[24px] font-medium mt-4 leading-relaxed mb-[64px]">
            และไม่ต้องห่วง หากคุณติดปัญหาใดๆ ส่งใบสมัครมาก่อน เราจะช่วยคุณเอง
          </p>

          {/* Section ข้อมูลพื้นฐาน */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto mb-12">
            <div>
              <label className="block mb-2 font-medium">
                ชื่อ <span className="text-primary">*</span>
              </label>
              <RoundedTextField
                placeholder="ชื่อ"
                value={form.firstName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, firstName: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">
                นามสกุล <span className="text-primary">*</span>
              </label>
              <RoundedTextField
                placeholder="นามสกุล"
                value={form.lastName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, lastName: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">
                หมายเลขโทรศัพท์ <span className="text-primary">*</span>
              </label>
              <RoundedTextField
                placeholder="หมายเลขโทรศัพท์"
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">
                จังหวัด <span className="text-primary">*</span>
              </label>
              <RoundedTextField
                select
                value={form.province}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, province: e.target.value }))
                }
                placeholder="เลือกจังหวัด"
              >
                <MenuItem value="">เลือกจังหวัด</MenuItem>
                {provinces.map((p) => (
                  <MenuItem key={p} value={p}>
                    {p}
                  </MenuItem>
                ))}
              </RoundedTextField>
            </div>
          </div>

          {/* Section Social */}
          <div className="max-w-4xl mx-auto space-y-6 mb-12">
            <div>
              <label className="block mb-2 font-medium">อีเมล</label>
              <RoundedTextField
                placeholder="อีเมล"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="block mb-4 font-medium">Social Media</label>
              {socialOrder.map(({ key, label, icon }) => (
                <div key={key} className="flex items-center mb-4 gap-4">
                  <Image src={icon} alt={label} width={24} height={24} />
                  <RoundedTextField
                    placeholder={`${label}`}
                    value={form.social[key]}
                    onChange={(e) => updateSocial(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <textarea
              rows={5}
              className="w-full rounded-3xl border border-gray-300 p-6 text-base leading-relaxed resize-none bg-white"
              placeholder="แนะนำตัวคร่าวๆ และ บอกไอเดีย เกี่ยวกับ Experience ของคุณ ที่อยากจะแชร์"
              value={form.recommendation}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, recommendation: e.target.value }))
              }
            />
          </div>

          {/* ปุ่มส่งฟอร์ม */}
          <div className="max-w-4xl mx-auto text-center">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full max-w-[268px] sm:w-[268px] h-[55px] px-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              <span className="block">ส่งฟอร์มเลย</span>
              <span className="block text-sm font-normal">
                เราจะติดต่อกลับให้เร็วที่สุด
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
