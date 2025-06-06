"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TextField, MenuItem, TextFieldProps } from "@mui/material";
import { LocalGuideFacade } from "@/services/facade/local.facade";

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
    phoneNumber: "",
    province: "",
    email: "",
    socials: {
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

  const updateSocial = (key: keyof typeof form.socials, value: string) => {
    setForm((prev) => ({
      ...prev,
      socials: {
        ...prev.socials,
        [key]: value,
      },
    }));
  };

  const toggleRole = (role: string) => {
    setForm((prevForm) => {
      const updatedRoles = { ...prevForm.roles };
      if (role in updatedRoles) {
        // ยกเลิกการเลือก
        delete updatedRoles[role];
      } else {
        // เลือกเพิ่ม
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
    "Shopping (Scouting) Assistance (ผู้ช่วยในการหาสินค้า)",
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

  // ตัวอย่างแมปชื่อ role กับ path รูป
  const roleIcons: Record<string, string> = {
    "Professional Tour guide (ไกด์นำเที่ยว)": "/images/local/1.png",
    "Travel buddy (เพื่อนเที่ยว)": "/images/local/2.png",
    "Driver (คนขับรถ)": "/images/local/4.png",
    "Photography / Videography (ช่างภาพ)": "/images/local/3.png", // แมปกับ Photographer เดิม
    "Interpreters (ล่ามแปลภาษา)": "/images/local/5.png", // แมปกับ Translator เดิม
    "Shopping (Scouting) Assistance (ผู้ช่วยในการหาสินค้า)":
      "/images/local/6.png", // คุณสามารถใส่ภาพใหม่ตามต้องการ
    "Travel Assistance": "/images/local/7.png",
    "ETC. / อื่นๆ": "/images/local/8_2.png",
  };

  const roleDescriptions: Record<string, string> = {
    "Professional Tour guide (ไกด์นำเที่ยว)":
      "สําหรับผู้ที่มีใบอนุญาตเป็นไกด์อย่างถูกต้องตามกฎหมาย พานักท่องเที่ยวเที่ยวชม สถานที่ต่างๆ พร้อมข้อมูลเชงลึกและความรู้ด้านวัฒนธรรม",
    "Travel buddy (เพื่อนเที่ยว)":
      "ไม่จำเป็นต้องเป็นไกด์ ขอแค่เป็นคนอัธยาศัยดี ชอบพบปะผู้คน  ไปเที่ยวเป็นเพื่อนเพื่อให้เขาได้รู้สึกถึงมิตรภาพและความอบอุ่นแบบไทยๆ",
    "Driver (คนขับรถ)":
      "ขอเพียงคุณขับรถได้ มีใบขับขี่ และพร้อมออกเดินทาง คุณอาจใช้รถของตัวเอง หรือขับรถเช่าที่นักท่องเที่ยวเตรียมไว้",
    "Photography / Videography (ช่างภาพ)":
      "ไม่ว่าคุณจะเป็นมืออาชีพพร้อมกล้องและอุปกรณ์ หรือมือสมัครเล่นถ่ายด้วยมือถือ",
    "Interpreters (ล่ามแปลภาษา)":
      "ใช้ทักษะทางภาษาของคุณ สื่อสารให้นักท่องเที่ยว เพื่อความเข้าใจที่ดียิ่งขึ้น",
    "Shopping (Scouting) Assistance (ผู้ช่วยในการหาสินค้)":
      "แนะนำหรือพาไปซื้อของ ช่วยต่อรองราคา หรือจัดหาสินค้า ตามความต้องการ เหมาะสำหรับ คนที่รู้แหล่งซื้อของดีๆ หรือ ค้นหาข้อมูลเก่งๆ",
    "Travel Assistance":
      "คอยช่วยเหลือ และ บริการ นักท่องเที่ยว ตามต้องการ เช่น ยกของ ต่อคิว เลี้ยงเด็ก และอื่นๆ",
    "ETC. / อื่นๆ": "สำหรับ คนที่อยากเป็น local แต่ไม่อยู่ในหัวข้อด้านบน",
  };

  const socialOrder: {
    key: keyof typeof form.socials;
    label: string;
    icon: string;
  }[] = [
    { key: "line", label: "Line ID", icon: socialIcons.line },
    { key: "facebook", label: "Facebook Page", icon: socialIcons.facebook },
    { key: "instagram", label: "Instagram", icon: socialIcons.instagram },
    { key: "youtube", label: "Youtube Channel", icon: socialIcons.youtube },
    { key: "tiktok", label: "Tiktok Channel", icon: socialIcons.tiktok },
  ];

  const handleSubmit = async () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.phoneNumber ||
      !form.province
    ) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    // แปลง roles object เป็น array ตาม API ตัวอย่าง (ชื่อ role อาจต้องแมปด้วยถ้าต่างกัน)
    const selectedTypes = Object.keys(form.roles);

    // แปลง social keys จาก form.socials ไปเป็น key ที่ API ต้องการ (fb, ig, line, tiktok, youtube)
    const social = {
      line: form.socials.line || "",
      facebook: form.socials.facebook || "",
      instagram: form.socials.instagram || "",
      youtube: form.socials.youtube || "",
      tiktok: form.socials.tiktok || "",
    };

    // ตัวอย่างหาค่า ip และ location แบบง่าย ๆ (ต้องปรับจริงตาม backend หรือ api ภายนอก)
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

    const application = {
      firstName: form.firstName,
      lastName: form.lastName,
      phoneNumber: form.phoneNumber,
      province: form.province,
      email: form.email || undefined,
      social,
      selectedTypes,
      recommendation: form.recommendation || undefined,
      ip,
      location,
    };

    try {
      const res = await fetch(
        "https://fft-dev.absolute.co.th:8080/api/form/local-guide",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(application),
        }
      );

      if (!res.ok) {
        throw new Error(`Error status: ${res.status}`);
      }

      alert("ส่งใบสมัครเรียบร้อยแล้ว ขอบคุณครับ!");
      setForm({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        province: "",
        email: "",
        socials: {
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
      {/* ✅ รูปด้านบนสุด */}
      <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[85vh] lg:h-[960px] overflow-hidden bg-gray-200">
        <Image
          src="/images/local/head.png"
          alt="Top Banner"
          fill
          priority
          className="object-cover object-center"
        />
        <div
          className="absolute inset-x-0 flex flex-col justify-center text-white gap-4 sm:gap-6 px-4 sm:px-10 lg:px-20"
          style={{
            top: "10%",
            bottom: "10%",
          }}
        >
          <h1 className="font-bold text-left sm:text-left text-2xl sm:text-4xl md:text-[38px] leading-tight max-w-[634px]">
            มาเป็น Local กับเรา
          </h1>

          <p className="text-left sm:text-left">
            <span className="block text-xl sm:text-4xl md:text-[56px] leading-tight max-w-[536px]">
              โอกาสสร้างรายได้กว่า
            </span>
            <span className="block font-bold text-6xl sm:text-[96px] md:text-[128px] leading-[1.1] max-w-[486px]">
              ฿60,000
            </span>
            <span className="block text-2xl sm:text-5xl md:text-[64px] leading-tight max-w-[232px]">
              ต่อเดือน
            </span>
          </p>

          <p className="text-left text-sm sm:text-lg md:text-xl leading-snug max-w-[441px]">
            ทําเป็นงานอิสระหรืองานประจํา คุณเลือกเลย!
          </p>

          <div className="flex justify-start">
            <button
              className="mt-4 sm:mt-6 px-6 sm:px-8 bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-semibold py-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              onClick={() => {
                window.location.href = "/สมัครงาน";
              }}
            >
              สมัครงานเลย
            </button>
          </div>
        </div>
      </div>

      <div className="relative w-full bg-gray-100 py-12 sm:py-16 lg:py-24">
        <div className="flex justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl w-full flex flex-col items-center gap-10">
            {/* Heading */}
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-primary leading-snug">
              เราทุกคนสามารถเป็น Local ได้
            </h2>

            {/* Paragraph */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black whitespace-pre-line leading-relaxed max-w-3xl">
              ไม่ว่าคุณจะเป็นไกด์นำเที่ยวมืออาชีพ
              เพื่อนเที่ยวผู้ชอบแบ่งปันประสบการณ์{"\n"}
              ตากล้องสมัครเล่นหรือนักถ่ายภาพมืออาชีพ ล่ามช่วยแปลภาษา{"\n"}
              คนขับรถที่พร้อมพานักท่องเที่ยวเดินทาง
              เพียงแค่คุณพูดภาษาต่างประเทศได้ {"\n"}
              และอยากช่วยให้นักท่องเที่ยวประทับใจกับเมืองไทยมากขึ้น
            </p>

            {/* Images */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-[105px] items-center justify-items-center w-full max-w-6xl">
              <div className="w-[180px] sm:w-[160px] md:w-[200px] lg:w-[220px]">
                <img
                  src="/images/local/asset1.png"
                  alt="Local 1"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-[220px] sm:w-[200px] md:w-[280px] lg:w-[340px]">
                <img
                  src="/images/local/asset2.png"
                  alt="Local 2"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-[180px] sm:w-[160px] md:w-[200px] lg:w-[220px]">
                <img
                  src="/images/local/asset3.png"
                  alt="Local 3"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-20 px-6 md:px-20 lg:px-40">
        <div className="relative mx-auto mb-[10px] w-fit">
          {/* รูปเส้นใต้ข้อความ */}
          {/* ข้อความ */}
          <h2 className="text-4xl font-bold text-primary relative z-10 text-center">
            สมัครเลย!
          </h2>
        </div>

        {/* ก้อนที่ 2: ข้อความเพิ่มเติม */}
        <p className="text-center text-[24px] font-medium mt-4 leading-relaxed mb-[64px]">
          และไม่ต้องห่วง หากคุณติดปัญหาใดๆ <br />
          ส่งใบสมัครมาก่อน เราจะช่วยคุณเอง
          <Image
            src="/images/local/smile.svg"
            alt="smile"
            width={24}
            height={24}
            className="inline ml-2"
          />
        </p>

        {/* ✅ Section 1 - ข้อมูลพื้นฐาน */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div>
            <label className="block text-gray-700 mb-2">ชื่อ</label>
            <RoundedTextField
              placeholder="ชื่อ"
              value={form.firstName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, firstName: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">นามสกุล</label>
            <RoundedTextField
              placeholder="นามสกุล"
              value={form.lastName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, lastName: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">หมายเลขโทรศัพท์</label>
            <RoundedTextField
              placeholder="เบอร์โทรศัพท์"
              value={form.phoneNumber}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">จังหวัด</label>
            <RoundedTextField
              select
              placeholder="เลือกจังหวัด"
              value={form.province}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, province: e.target.value }))
              }
            >
              <MenuItem value="">เลือกจังหวัด</MenuItem>
              {provinces.map((prov) => (
                <MenuItem key={prov} value={prov}>
                  {prov}
                </MenuItem>
              ))}
            </RoundedTextField>
          </div>
        </div>

        {/* ✅ Section 2 - Socials + Roles */}
        <div className="max-w-4xl mx-auto mt-6 space-y-6">
          <div>
            <label className="block text-gray-700 mb-2">อีเมล</label>
            <RoundedTextField
              placeholder="อีเมล"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-4">Social Media</label>
            {socialOrder.map(({ key, label, icon }) => (
              <div key={key} className="flex items-center mb-4">
                <Image
                  src={icon}
                  alt={label}
                  width={24}
                  height={24}
                  className="mr-4"
                />
                <TextField
                  variant="outlined"
                  fullWidth
                  placeholder={` ${label} `}
                  value={form.socials[key]}
                  onChange={(e) => updateSocial(key, e.target.value)}
                  sx={{
                    backgroundColor: "#fff",
                    borderRadius: "9999px",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "9999px",
                      "& fieldset": {
                        borderColor: "#D1D5DB",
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
              </div>
            ))}
          </div>

          <div>
            <label className="w-full max-w-[824px] text-xl sm:text-2xl md:text-[24px] text-black mt-16 mb-4 text-center font-medium mx-auto block">
              เลือกประเภท Local ที่คุณถนัด (เลือกได้มากกว่า 1 ประเภท)
            </label>

            <div className="flex flex-col items-center gap-6 w-full">
              {" "}
              {/* เพิ่ม w-full ให้ container ด้วย */}
              {rolesList.map((role) => {
                const isSelected = role in form.roles;
                return (
                  <div key={role} className="w-full">
                    {" "}
                    {/* ลบ max-w-[720px] ออก */}
                    <button
                      type="button"
                      onClick={() => toggleRole(role)}
                      className={`w-full border rounded-md p-3 text-sm font-medium transition-all
              ${isSelected ? "bg-primary text-white border-primary" : "border-gray-300 text-gray-900"}
              text-left flex items-center gap-4`}
                    >
                      <Image
                        src={roleIcons[role]}
                        alt={role}
                        width={48}
                        height={48}
                        className="flex-shrink-0"
                      />
                      <div className="flex flex-col justify-center">
                        <span className="font-semibold leading-tight">
                          {role}
                        </span>
                        <span className="text-xs text-black leading-snug">
                          {roleDescriptions[role]}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <textarea
              className="w-full rounded-md border border-gray-300 p-3"
              rows={5}
              placeholder="ข้อความแนะนำตัวคร่าวๆ"
              value={form.recommendation}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, recommendation: e.target.value }))
              }
            />
          </div>

          {/* ปุ่มสมัครงาน */}
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full max-w-[268px] sm:w-[268px] h-[55px] px-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition flex flex-col items-center justify-center text-center mx-auto"
          >
            <span>ส่งฟอร์มเลย</span>
            <span className="text-sm font-normal">
              เราจะติดต่อกลับให้เร็วที่สุด
            </span>
          </button>
        </div>
      </div>
      <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] xl:h-[960px] overflow-hidden bg-gray-200">
        <Image
          src="/images/local/9.jpg"
          alt="Top Banner"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/100 via-white/30 to-transparent z-10" />
      </div>
    </>
  );
}

export default Page;
