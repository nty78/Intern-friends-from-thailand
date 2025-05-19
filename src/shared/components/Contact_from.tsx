"use client";
import React, { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@/shared/components/Button";
import TextField from "@mui/material/TextField";
import Image from "next/image";

// Interface สำหรับ formData
interface FormData {
  firstName: string;
  phone: string;
  address: string;
  description: string;
  localTypes: string[];
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
}

type Contact = {
  img:string;
  headContact:string;
  supContact:string;
}

interface ContactFormProps {
  data:Contact;
}

const ContactForm: React.FC<ContactFormProps> = ({data}) => {
  // State
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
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
    e.preventDefault()
    console.log(formData);
  };

  // Local Types
  const localTypes = [
    "Travel Buddy / เพื่อนพาเที่ยว",
    "Photography / ตากล้อง-ถ่ายภาพ",
    "Driver / คนขับรถ (มีรถ หรือไม่มีรถก็ได้)",
    "Interpreter / ล่าม",
    "Professional tour guide / ไกด์แบบมีบัตรไกด์",
    "อื่นๆ",
  ];

  // Input Fields
  const inputFields = [
    { name: "firstName", label: "ชื่อ" },
    { name: "phone", label: "เบอร์โทรศัพท์" },
    { name: "address", label: "ที่อยู่" },
    { name: "description", label: "Description" },
  ];

  // Social Media Fields
  const socialFields = [
    { name: "facebook", label: "Facebook", icon: "/icons/facebook.svg" },
    { name: "instagram", label: "Instagram", icon: "/icons/instagram.svg" },
    { name: "tiktok", label: "TikTok", icon: "/icons/tiktok.svg" },
    { name: "youtube", label: "YouTube", icon: "/icons/youtube.svg" },
  ];

  return (
    <div className="flex flex-col md:flex-row w-full max-w-5xl h-full md:h-[800px] mx-auto overflow-hidden rounded-[40px] bg-white relative">
      {/* Left Image Section */}
      <div className="flex-1 bg-cover bg-center rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none relative min-h-[300px] md:min-h-auto">
        <Image
          src={data.img}
          alt={data.img}
          className="w-full h-full object-cover rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none"
        />

        {/* Text Overlay */}
        {(data.headContact || data.supContact) && (
          <div className="absolute inset-0 flex flex-col items-start justify-end bg-black/50 text-white p-8 rounded-[40px] md:rounded-l-[40px] md:rounded-tr-none">
            <h2 className="text-4xl font-bold mb-4">
              {data.headContact}
            </h2>
            <p className="text-lg">
                {data.supContact}
            </p>
          </div>
        )}
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-[480px] h-auto md:h-[800px] gap-8 pt-12 pr-6 pb-12 pl-6 bg-white rounded-b-[40px] md:rounded-r-[40px] max-h-full overflow-y-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          กรอกฟอร์มด้านล่างนี้ แล้วรอการติดต่อกลับจากเรา
        </h2>
        <form className="grid grid-cols-1 gap-y-6" onSubmit={handleSubmit}>
          <fieldset className="space-y-4 mb-4">
            <legend className="text-xl md:text-2xl font-bold">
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
                  {type}
                </label>
              ))}
            </div>
          </fieldset>

          {inputFields.map((field) => (
            <TextField
              key={field.name}
              name={field.name}
              label={field.label}
              value={formData[field.name as keyof FormData]}
              onChange={handleInputChange}
              fullWidth
              variant="standard"
              multiline
            />
          ))}

          {socialFields.map((field) => (
            <div key={field.name} className="flex items-center mb-4">
              <Image
                src={field.icon}
                alt={field.label}
                fill
                className="w-6 h-6 mr-4 rounded-lg object-cover flex-shrink-0"
              />
              <TextField
                name={field.name}
                label={field.label}
                value={formData[field.name as keyof FormData]}
                onChange={handleInputChange}
                fullWidth
                variant="standard"
              />
            </div>
          ))}

          <Button
            label="ส่งข้อมูล"
            size="medium"
            classNames="w-[135px] h-[48px] gap-[8px] rounded-[90px] px-[16px] bg-black text-white hover:bg-gray-800 flex items-center"
            shape="pill"
            impact="bold"
            icon={<ArrowForwardIcon fontSize="medium" />}
            iconPosition="right"
          />
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
