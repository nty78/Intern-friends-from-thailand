"use client";

import { useEffect, useState } from "react";
import { InvestorFacade } from "@/services/facade/investor.facade";

interface InvestmentFormData {
  name: string;
  email: string;
  country: string;
  investmentAmount: string;
  equityShare: string;
  connectionInspiration: string;
  referralSource: string;
  message: string;
}

export default function InvestmentForm() {
  const [formData, setFormData] = useState<InvestmentFormData>({
    name: "",
    email: "",
    country: "",
    investmentAmount: "",
    equityShare: "",
    connectionInspiration: "",
    referralSource: "",
    message: "",
  });

  const [ip, setIp] = useState("");
  const [location, setLocation] = useState("");
  const [countries, setCountries] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => setIp(data.ip))
      .catch(console.error);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocation(`${latitude}, ${longitude}`);
        },
        console.error,
        { enableHighAccuracy: true }
      );
    }

    fetch("https://restcountries.com/v3.1/all?fields=name")
      .then((res) => res.json())
      .then((data) => {
        const countryNames = data
          .map((country: any) => country.name.common)
          .sort((a: string, b: string) => a.localeCompare(b));
        setCountries(countryNames);
      })
      .catch(console.error);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "investmentAmount" || name === "equityShare") {
      if (/^\d*$/.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      ip,
      location,
    };

    await InvestorFacade.create(payload)
      .then((res) => {
        if (res.data.success) {
          alert("ข้อมูลถูกส่งเรียบร้อยแล้ว!");
          setFormData({
            name: "",
            email: "",
            country: "",
            investmentAmount: "",
            equityShare: "",
            connectionInspiration: "",
            referralSource: "",
            message: "",
          });
        }
      })
      .catch((error) => {
        console.log(error);
        alert("ข้อมูลถูกส่งล้มเหลว!");
      });
  };

  return (
    <div className="">
      <div
        className="bg-white rounded-[24px] px-4 sm:px-6 md:px-10 py-8 sm:py-12 md:py-16 overflow-y-auto w-full max-w-[720px] lg:h-[1080px] mx-auto"
        style={{scrollbarWidth: "none" ,msOverflowStyle: "none" }}
      >
        <form className="w-full flex flex-col gap-y-8" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Name / ชื่อ
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Email / อีเมล
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Country */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Country / ประเทศ
            </label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white"
            >
              <option value="" disabled>
                Select your country / เลือกประเทศของคุณ
              </option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {/* Investment Amount */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Investment Amount / จำนวนเงินลงทุน (THB)
            </label>
            <div className="relative">
              <input
                type="number"
                name="investmentAmount"
                inputMode="numeric"
                value={formData.investmentAmount}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg pr-10"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                ฿
              </span>
            </div>
          </div>

          {/* Equity Share */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Desired Equity Share *
            </label>
            <div className="relative">
              <input
                type="number"
                name="equityShare"
                inputMode="numeric"
                value={formData.equityShare}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg pr-10"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                %
              </span>
            </div>
          </div>

          {/* Connection Inspiration */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              How did you first learn about Friends from Thailand?
              <br />
              ท่านได้รู้จัก Friends from Thailand ได้อย่างไร?
            </label>
            <textarea
              name="connectionInspiration"
              value={formData.connectionInspiration}
              onChange={handleChange}
              placeholder="Please share how you discovered us. / กรุณาบอกวิธีที่ท่านได้รู้จักเรา"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Referral Source */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              What inspired you to connect with Friends from Thailand?
              <br />
              อะไรเป็นแรงบันดาลใจให้ท่านติดต่อกับเรา?
            </label>
            <textarea
              name="referralSource"
              value={formData.referralSource}
              onChange={handleChange}
              placeholder="Please explain why you are interested in investing / กรุณาอธิบายเหตุผลที่ท่านสนใจการลงทุนกับเรา"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 mb-2 text-sm sm:text-base">
              Message / ข้อความ
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Please write your message or any additional information here / กรุณากรอกข้อความหรือข้อมูลเพิ่มเติมที่ท่านต้องการระบุ"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full p-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition flex flex-col items-center"
          >
            JOIN THE JOURNEY
            <span className="text-sm font-normal mt-1">
              We will reach out to you for more details.
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
