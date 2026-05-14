# 🇹🇭 Friends From Thailand (FFT) - แพลตฟอร์ม E-commerce และการท่องเที่ยว

> **⚠️ หมายเหตุ (Disclaimer):** Repository นี้เป็นเพียงชุดโค้ดบางส่วน (Snapshot) ที่ผมได้ร่วมพัฒนาในช่วงที่เข้ารับการฝึกงานในตำแหน่ง Frontend Developer โดยมีวัตถุประสงค์เพื่อนำเสนอโครงสร้างการเขียนโค้ด (Architecture) การสร้าง UI Components และระบบจัดการ State ที่ผมได้รับผิดชอบ ไม่ใช่เวอร์ชันสมบูรณ์ของแอปพลิเคชันที่เปิดใช้งานในเชิงพาณิชย์ 

เว็บแพลตฟอร์มที่ครอบคลุมการให้บริการด้านการท่องเที่ยวและ E-commerce พัฒนาด้วยเทคโนโลยี Frontend สมัยใหม่ โดยให้ความสำคัญกับการรองรับผู้ใช้งานจำนวนมาก (Scalability) และความง่ายในการดูแลรักษาโค้ดในระยะยาว (Maintainability)

## ✨ บทบาทและความรับผิดชอบหลัก (Key Responsibilities)
- **การพัฒนาฟีเจอร์และหน้าจอหลัก (Core Modules Development):** รับผิดชอบการพัฒนาหน้า Web Application แบบ Responsive ในส่วนที่สำคัญ ได้แก่ **Investor**, **Local**, **Experience** และ **Work with Us**
- **การเชื่อมต่อระบบหลังบ้าน (API Integration):** ทำหน้าที่เชื่อมต่อข้อมูลระหว่างหน้าบ้าน (Frontend) และระบบหลังบ้าน (Backend API) เพื่อจัดการการแสดงผล ดึงข้อมูล และส่งข้อมูลกลับไปประมวลผลได้อย่างถูกต้อง
- **การออกแบบโครงสร้างโปรเจกต์ (Frontend Architecture):** พัฒนาและจัดการโครงสร้างโค้ดโดยใช้ **Facade Pattern** เพื่อแยกการทำงานของ UI Components ออกจาก Business Logic และการเชื่อมต่อ API ทำให้โค้ดสะอาดและลดความซับซ้อน
- **การจัดการสถานะของแอปพลิเคชัน (State Management):** ควบคุมและจัดการ Global State รวมถึงการไหลเวียนของข้อมูล (Data flow) ทั่วทั้งระบบด้วย **Redux**

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Language:** TypeScript
- **State Management:** Redux
- **Architecture:** Facade Design Pattern
- **Infrastructure:** Docker

## 📸 ภาพประกอบผลงาน (Project Showcase)
*(📌 คำแนะนำ: นำรูปหน้าเว็บ Investor, Local, Experience หรือ Work with Us ที่คุณเป็นคนเขียนขึ้นมาเอง มาแปะตรงนี้ 2-3 รูปครับ จะเป็นการโชว์ผลงานที่ทรงพลังมากๆ)*

## 👨‍💻 ผู้พัฒนา (Developer)
**Teerapat Yodpayut**
*ผลงานนี้เป็นส่วนหนึ่งของการฝึกงานในตำแหน่งนักพัฒนาซอฟต์แวร์*