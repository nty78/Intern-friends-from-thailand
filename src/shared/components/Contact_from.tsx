"use client";
import React, { useState, useEffect } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@/shared/components/Button";
import TextField from "@mui/material/TextField";
import Image from "next/image";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  localTypes: string[]; // จะเก็บค่า label แบบเต็ม
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
}

type Contact = {
  img: string;
  headContact: string;
};

interface ContactFormProps {
  data: Contact;
}

const ContactForm: React.FC<ContactFormProps> = ({ data }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    description: "",
    localTypes: [],
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  });

  const [ip, setIp] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    // ดึง Public IP
    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => {
        setIp(data.ip);
      })
      .catch(console.error);

    // ดึง Private IP ผ่าน WebRTC
    const getLocalIP = async () => {
      try {
        const pc = new RTCPeerConnection();
        pc.createDataChannel("");
        pc.createOffer()
          .then((offer) => pc.setLocalDescription(offer))
          .catch(console.error);

        pc.onicecandidate = (event) => {
          if (event.candidate) {
            const ipMatch = event.candidate.candidate.match(
              /(?:[0-9]{1,3}\.){3}[0-9]{1,3}/
            );
            if (ipMatch && !ip) {
              setIp(ipMatch[0]);
              console.log("Private IP:", ipMatch[0]);
              pc.close();
            }
          }
        };
      } catch (error) {
        console.error("Error getting private IP:", error);
      }
    };

    getLocalIP();

    // ดึง Location (Latitude, Longitude)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude}, ${longitude}`);
        },
        (error) => console.error(error),
        { enableHighAccuracy: true }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.localTypes.length) {
      alert("กรุณาเลือกประเภทของ Local อย่างน้อย 1 รายการ");
      return;
    }
    if (!formData.phone.trim()) {
      alert("กรุณากรอกเบอร์โทรศัพท์");
      return;
    }
    if (!formData.address.trim()) {
      alert("กรุณากรอกที่อยู่");
      return;
    }

    const locationObject = (() => {
      if (!location) return null;
      const parts = location.split(",");
      if (parts.length !== 2) return null;
      return {
        lat: parseFloat(parts[0].trim()),
        lng: parseFloat(parts[1].trim()),
      };
    })();

    console.log("IP:", ip);
    console.log("Location (lat,lng):", location);

    const payload = {
      title: "local",
      type: formData.localTypes, // เป็น array ของ string
      name: formData.fullName,
      email: formData.email,
      call: formData.phone,
      county: formData.address,
      description: formData.description,
      facebook: formData.facebook,
      instagram: formData.instagram,
      tikTok: formData.tiktok, // tiktok ตัว T ใหญ่
      youtube: formData.youtube,
      ip,
      location,
    };

    try {
      const response = await fetch(
        "https://fft-dev.absolute.co.th:8080/api/auth/experience",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error("ส่งข้อมูลล้มเหลว");
      }

      alert("ส่งข้อมูลสำเร็จ!");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        description: "",
        localTypes: [],
        facebook: "",
        instagram: "",
        tiktok: "",
        youtube: "",
      });
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล");
      console.error(error);
    }
  };

  const localTypes = [
    { label: "Travel Buddy / เพื่อนพาเที่ยว", value: "Travel Buddy" },
    { label: "Photography / ตากล้อง-ถ่ายภาพ", value: "Photography" },
    { label: "Driver / คนขับรถ (มีรถ หรือไม่มีรถก็ได้)", value: "Driver" },
    { label: "Interpreter / ล่าม", value: "Interpreter" },
    {
      label: "Professional tour guide / ไกด์แบบมีบัตรไกด์",
      value: "Professional tour guide",
    },
    { label: "อื่นๆ", value: "อื่นๆ" },
  ];

  const inputFields = [
    { name: "fullName", label: "ชื่อ" },
    { name: "email", label: "อีเมล" },
    { name: "phone", label: "เบอร์โทรศัพท์" },
    { name: "address", label: "ที่อยู่" },
    { name: "description", label: "Description" },
  ];

  const socialFields = [
    { name: "facebook", label: "Facebook", icon: "/icons/facebook.svg" },
    { name: "instagram", label: "Instagram", icon: "/icons/instagram.svg" },
    { name: "tiktok", label: "TikTok", icon: "/icons/tiktok.svg" },
    { name: "youtube", label: "YouTube", icon: "/icons/youtube.svg" },
  ];

  return (
    <div className="flex flex-col xl:flex-row container !p-0 mx-auto overflow-hidden rounded-[40px] bg-white relative h-auto xl:h-[80dvh] xl:min-h-[899px]">
      {/* Left Image Section */}
      <div className="flex-none xl:w-2/4 relative overflow-hidden aspect-[4/3] xl:aspect-auto min-h-[300px] xl:min-h-auto">
        <Image src={data.img} alt={data.img} fill className="object-cover" />

        {/* Text Overlay */}
        {data.headContact && (
          <div className="absolute inset-0 flex flex-col items-start justify-end bg-black/50 text-white p-8">
            <h2 className="text-2xl xl:text-4xl font-bold">
              {data.headContact}
            </h2>
          </div>
        )}
      </div>

      {/* Right Form Section */}
      <div className="grow gap-8 py-12 px-6 bg-white overflow-y-auto hide-scrollbar">
        <h2 className="text-xl lg:text-3xl font-bold mb-8 text-center lg:text-left">
          กรอกฟอร์มด้านล่างนี้ แล้วรอการติดต่อกลับจากเรา
        </h2>

        <form className="grid grid-cols-1 gap-y-6" onSubmit={handleSubmit}>
          <fieldset className="space-y-4 mb-4">
            <legend className="text-lg lg:text-2xl font-bold">
              ประเภทของ Local (เลือกได้มากกว่า 1)
            </legend>
            <div className="space-y-2 border-b pb-4">
              {localTypes.map((type, i) => (
                <label key={i} className="flex items-center">
                  <input
                    type="checkbox"
                    name={type.value}
                    checked={formData.localTypes.includes(type.value)}
                    onChange={handleCheckboxChange}
                    className="mr-2"
                  />
                  {type.label}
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
              multiline={field.name === "description"}
            />
          ))}

          {socialFields.map((field) => (
            <div key={field.name} className="flex items-center mb-4">
              <Image
                src={field.icon}
                alt={field.label}
                width={24}
                height={24}
                className="mr-4 rounded-lg object-cover flex-shrink-0"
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
            classNames="w-full lg:w-[135px] h-[48px] gap-[8px] rounded-[90px] px-[16px] bg-black text-white hover:bg-gray-800 flex items-center"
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
