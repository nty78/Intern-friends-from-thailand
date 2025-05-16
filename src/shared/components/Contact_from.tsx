"use client";

import React, { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@/shared/components/Button";
import TextField from "@mui/material/TextField";

// กำหนด interface สำหรับ formData
interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  description: string;
  localTypes: string[];
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
}

const ContactForm = () => {
  // State
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    description: "",
    localTypes: [],
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  });

  // Handlers
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prevData) => {
      const updatedLocalTypes = checked
        ? [...prevData.localTypes, name]
        : prevData.localTypes.filter((type) => type !== name);
      return { ...prevData, localTypes: updatedLocalTypes };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  // Local Types
  const localTypes = [
    "Travel Buddy / เพื่อนพาเที่ยว",
    "Photography/ ตากล้อง-ถ่ายภาพ",
    "Driver / คนขับรถ (มีรถ หรือไม่มีรถก็ได้)",
    "Interpreter / ล่าม",
    "Professional tour guide / ไกด์แบบมีบัตรไกด์",
    "อื่นๆ",
  ];

  // Input Fields
  const inputFields: { name: keyof FormData; label: string }[] = [
    { name: "firstName", label: "ชื่อ" },
    { name: "lastName", label: "นามสกุล" },
    { name: "phone", label: "เบอร์โทรศัพท์" },
    { name: "address", label: "ที่อยู่" },
    { name: "description", label: "Description" },
  ];

  // Social Media Fields
  const socialFields: { name: keyof FormData; label: string; icon: string }[] =
    [
      { name: "facebook", label: "Facebook", icon: "/icons/facebook.svg" },
      { name: "instagram", label: "Instagram", icon: "/icons/instagram.svg" },
      { name: "tiktok", label: "TikTok", icon: "/icons/tiktok.svg" },
      { name: "youtube", label: "YouTube", icon: "/icons/youtube.svg" },
    ];

  return (
    <div className="flex flex-col md:flex-row w-full max-w-7xl h-full md:h-[800px] mx-auto overflow-hidden rounded-[40px] bg-white relative">
      {/* Left Image Section */}
      <div className="flex-1 bg-cover bg-center rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none relative">
        <img
          src="/people/3.jpg"
          alt="รูปภาพที่เกี่ยวข้อง"
          className="w-full h-full object-cover rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none"
        />

        {/* Overlay Text */}
        <div className="absolute inset-0 flex items-end justify-start bg-black/60 rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none p-8">
          <h2 className="w-[688px] h-[147px] font-title font-bold text-[80px] leading-[100%] tracking-[0px] text-white">
            ไม่ต้องห่วง เราได้เตรียมเครื่องมือให้คุณ พร้อมแล้ว
            และหากคุณยังไม่มีไอเดีย เราจะช่วยให้ไอเดียคุณเอง
          </h2>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="w-[480px] h-[800px] gap-[32px] pt-[64px] pr-[24px] pb-[64px] pl-[24px] bg-white rounded-b-[40px] md:rounded-r-[40px] max-h-full overflow-y-auto">
        {/* Header */}
        <h2 className="text-2xl font-bold">
          กรอกฟอร์มด้านล่างนี้ แล้วรอการติดต่อกลับจากเรา
        </h2>

        {/* Form */}
        <form className="grid grid-cols-1 gap-y-6" onSubmit={handleSubmit}>
          {/* Local Types */}
          <fieldset className="space-y-4 mb-4">
            <legend className="text-xl font-bold">
              ประเภทของ Local (เลือกได้มากกว่า 1)
            </legend>
            <div className="space-y-2 border-b pb-4">
              {localTypes.map((type) => (
                <label key={type} className="flex items-center">
                  <input
                    type="checkbox"
                    name={type}
                    onChange={handleCheckboxChange}
                    className="mr-2"
                  />
                  {type === "Professional tour guide"
                    ? "ไกด์มีใบรับรอง"
                    : type === "Other"
                      ? "อื่นๆ / Other"
                      : type}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Contact Information */}
          <div className="space-y-6 py-4 border-gray-300">
            <h4 className="text-xl font-bold">ประเภทของ Local</h4>

            {inputFields.map((field) => (
              <TextField
                key={field.name}
                name={field.name}
                label={field.label}
                value={formData[field.name]}
                onChange={handleInputChange}
                fullWidth
                variant="standard"
              />
            ))}

            {/* Social Media Fields */}
            {socialFields.map((field) => (
              <div key={field.name} className="flex items-center mb-4">
                <img
                  src={field.icon}
                  alt={field.label}
                  className="w-6 h-6 mr-4 rounded-lg object-cover flex-shrink-0"
                />
                <TextField
                  name={field.name}
                  label={field.label}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  fullWidth
                  variant="standard"
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <Button
            label="ส่งข้อมูล"
            size="medium"
            classNames="bg-black text-white hover:bg-black py-[12px] px-[24px] rounded-full w-[135px]"
            shape="pill"
            impact="bold"
            icon={<ArrowForwardIcon fontSize="medium" />}
            iconPosition="right"
            onClick={() => console.log("Button clicked!")}
          />
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
