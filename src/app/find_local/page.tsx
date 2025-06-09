// "use client";

// import React from "react";
// import Image from "next/image";
// import Button from "@/shared/components/Button";
// import { useState } from "react";
// import { TextField, MenuItem } from "@mui/material";

// function Page({ openPopup }: { openPopup: () => void }) {
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     phone: "",
//     role: "",
//     email: "",
//     social: "",
//     etc: "",
//     message: "",
//     roles: [] as string[],
//   });

//   const rolesList = [
//     "Professional Tour guide (มัคคุเทศก์)",
//     "Travel buddy (เพื่อนเที่ยว)",
//     "Driver (คนขับรถ)",
//     "Photography / Videography (ช่างภาพ)",
//     "Interpreters (ล่ามแปลภาษา)",
//     "Shopping/Scouting Assistance (ผู้ช่วยในการเลือกสินค้า)",
//     "Travel Assistance",
//     "ETC. / อื่นๆ",
//   ];

//   const toggleRole = (role: string) => {
//     setForm((prev) => ({
//       ...prev,
//       roles: prev.roles.includes(role)
//         ? prev.roles.filter((r) => r !== role)
//         : [...prev.roles, role],
//     }));
//   };

//   return (
//     <>
//       {/* Hero section */}
//       <div className="relative w-full h-[800px]">
//         <Image
//           src="/images/local/8.png"
//           alt="background"
//           fill
//           className="object-cover"
//           priority
//         />
//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
//           <h1 className="w-[634px] text-[48px] font-extrabold leading-tight font-title">
//             มาเป็น Local กับเรา
//           </h1>
//           <p className="mt-[32px] mb-[32px] w-[536px] text-[20px] leading-[120%]">
//             โอกาสสร้างรายได้กว่า
//             <br />
//             <span className="text-[28px] font-bold">฿60,000</span>
//             <br />
//             ต่อเดือน
//             <br />
//             ทำเป็นงานอิสระหรืองานประจำ คุณเลือกเลย!
//           </p>
//           <Button
//             label="สมัครเลย"
//             size="medium"
//             classNames="w-[182px] h-[64px] gap-[24px] rounded-[90px] bg-black text-white hover:bg-gray-800 flex items-center justify-center"
//             shape="pill"
//             impact="bold"
//             onClick={openPopup}
//           />
//         </div>
//       </div>

//       {/* ส่วนเนื้อหา */}
//       <div className="flex flex-col items-center w-full max-w-[1920px] mx-auto px-6 md:px-20 lg:px-32 py-12 md:py-24 bg-white rounded-t-[64px]">
//         <div className="w-[1280px] flex flex-col gap-[40px] items-center justify-center text-center">
//           <h2 className="text-primary font-bold">
//             เราทุกคนสามารถเป็น Local ได้
//           </h2>
//           <p className="text-secondary text-[32px] leading-snug">
//             ไม่ว่าคุณจะเป็นไกด์นําเที่ยวมืออาชีพ
//             เพื่อนเที่ยวผู้ชอบแบ่งปันประสบการณ์
//             <br />
//             ตากล้องสมัครเล่นหรือนักถ่ายภาพมืออาชีพ ล่ามช่วยแปลภาษา
//             <br />
//             คนขับรถที่พร้อมพานักท่องเที่ยวเดินทาง
//             เพียงแค่คุณพูดภาษาต่างประเทศได้
//             <br />
//             และอยากช่วยให้นักท่องเที่ยวประทับใจกับเมืองไทยมากขึ้น
//           </p>
//         </div>

//         {/* แกลเลอรีรูปภาพ */}
//         <div className="mt-12 flex gap-[105px]">
//           {["asset1.png", "asset2.png", "asset3.png"].map((img, idx) => (
//             <div
//               key={idx}
//               className="relative"
//               style={{
//                 width: idx === 1 ? "404px" : "251px",
//                 height: "320px",
//               }}
//             >
//               <Image
//                 src={`/images/local/${img}`}
//                 alt={`รูปที่ ${idx + 1}`}
//                 fill
//                 className="object-cover rounded-lg"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ฟอร์มสมัคร */}
//       <div className="bg-white w-full py-20 px-6 md:px-20 lg:px-40">
//         <h2 className="text-4xl font-bold text-center text-primary mb-4">
//           สมัครเลย!
//         </h2>
//         <div className="flex justify-center mb-8 text-gray-600">
//           <div
//             className="text-center font-bold text-[32px] leading-[100%]"
//             style={{ letterSpacing: "0px" }}
//           >
//             <p style={{ width: "1200px", height: "41px" }} className="mx-auto">
//               <span className="block">และไม่ต้องห่วง หากคุณติดปัญหาใดๆ</span>
//               <span className="inline-flex items-center justify-center">
//                 ส่งใบสมัครมาก่อน เราจะช่วยคุณเอง
//                 <Image
//                   src="/images/local/smile.svg"
//                   alt="help"
//                   width={43}
//                   height={25}
//                   style={{
//                     width: "42.88px",
//                     height: "24.73px",
//                     marginLeft: "8px",
//                   }}
//                 />
//               </span>
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//           <TextField label="ชื่อ" fullWidth />
//           <TextField label="นามสกุล" fullWidth />
//           <TextField label="หมายเลขโทรศัพท์" fullWidth />
//           <TextField select label="จังหวัด" fullWidth>
//             <MenuItem value="ชาย">ชาย</MenuItem>
//             <MenuItem value="หญิง">หญิง</MenuItem>
//             <MenuItem value="อื่นๆ">อื่นๆ</MenuItem>
//           </TextField>
//           <TextField label="Email" fullWidth />
//           <TextField label="Social Media ID" fullWidth />
//         </div>

//         <div className="max-w-4xl mx-auto mt-12">
//           <h3 className="font-bold mb-4">
//             เลือกประเภท Local ที่คุณถนัด (เลือกได้มากกว่า 1 ประเภท)
//           </h3>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {rolesList.map((role) => (
//               <button
//                 key={role}
//                 onClick={() => toggleRole(role)}
//                 className={`w-full text-left p-4 border rounded-xl transition ${
//                   form.roles.includes(role)
//                     ? "bg-blue-100 border-blue-500"
//                     : "bg-white hover:bg-gray-50"
//                 }`}
//               >
//                 {role}
//               </button>
//             ))}
//           </div>
//           {form.roles.includes("ETC. / อื่นๆ") && (
//             <TextField
//               className="mt-4"
//               fullWidth
//               label="อื่นๆ โปรดระบุ"
//               value={form.etc}
//               onChange={(e) =>
//                 setForm((prev) => ({ ...prev, etc: e.target.value }))
//               }
//             />
//           )}
//         </div>

//         <div className="max-w-4xl mx-auto mt-6">
//           <TextField
//             label="ข้อความเพิ่มเติมหรือคำถาม"
//             multiline
//             rows={4}
//             fullWidth
//             value={form.message}
//             onChange={(e) =>
//               setForm((prev) => ({ ...prev, message: e.target.value }))
//             }
//           />
//         </div>

//         <div className="text-center mt-10">
//           <Button
//             label="ส่งฟอร์มสมัคร"
//             classNames="bg-primary text-white px-10 py-4 rounded-full text-lg"
//             onClick={() => alert("ส่งฟอร์มเรียบร้อยแล้ว")}
//           />
//         </div>
//       </div>

//       {/* พื้นหลังท้ายสุด */}
//       <div className="relative w-full h-[800px]">
//         <Image
//           src="/images/local/9.jpg"
//           alt="background"
//           fill
//           className="object-cover"
//           priority
//         />
//         <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-b from-transparent to-white z-10" />
//       </div>
//     </>
//   );
// }

// export default Page;
