(function () {
  "use strict";

  const STORAGE_KEY = "roadmap_100k_quest_v1";

  const RANKS = [
    { level: 1, minXp: 0, title: "CAD Apprentice (20K)", icon: "📐" },
    { level: 2, minXp: 250, title: "HTML & CSS Forger", icon: "🎨" },
    { level: 3, minXp: 600, title: "JS Mechanic", icon: "⚙️" },
    { level: 4, minXp: 1050, title: "React Builder", icon: "⚛️" },
    { level: 5, minXp: 1550, title: "SQL & API Architect", icon: "🗄️" },
    { level: 6, minXp: 2100, title: "AI Systems Crafter", icon: "🤖" },
    { level: 7, minXp: 2650, title: "Remote Ready (50K+)", icon: "🌍" },
    { level: 8, minXp: 3200, title: "100K Challenger", icon: "👑" }
  ];

  const DAILY_HABITS = [
    { id: "code", label: "💻 โค้ดเอง / แกะโค้ด (60 นาที)", xp: 15 },
    { id: "shadow", label: "🎧 Shadowing อังกฤษออกเสียง (15 นาที)", xp: 15 },
    { id: "voice", label: "🗣️ พูดคุยกับ AI Voice (15 นาที)", xp: 15 },
    { id: "log", label: "📝 จดสิ่งที่เข้าใจวันนี้ (5 นาที)", xp: 10 }
  ];

  const MONTHS = [
    {
      month: 1,
      title: "เดือนที่ 1: ปูพื้นฐานเว็บ HTML/CSS + ปลดล็อกปากภาษาอังกฤษ",
      goal: "สร้างหน้าเว็บสวยๆ ด้วยมือตัวเองได้ เข้าใจโครงสร้างเว็บ และพูดอังกฤษออกเสียงทุกวัน",
      weeks: [
        {
          week: 1,
          title: "โครงสร้างเว็บ & HTML5 พื้นฐาน",
          boss: false,
          prompt: "ฉันเป็นวิศวกรเครื่องกลที่เริ่มเรียนเขียนเว็บจาก 0 ช่วยสอน HTML5 พื้นฐาน (Semantic tags, form, table) แบบเข้าใจง่าย พร้อมให้โจทย์สร้างหน้า Resume ส่วนตัวทีละขั้นโดยไม่เฉลยโค้ดทั้งหมดในทีเดียว",
          tasks: [
            { id: "w1_1", cat: "coding", skill: "js", xp: 30, text: "เรียน HTML5 พื้นฐาน (div, section, form, input, button, table) จาก The Odin Project / freeCodeCamp" },
            { id: "w1_2", cat: "handson", skill: "js", xp: 40, text: "พิมพ์สร้างหน้า Resume/Profile Page ด้วย HTML ล้วน 100% ด้วยตัวเอง" },
            { id: "w1_3", cat: "english", skill: "en", xp: 35, text: "Shadowing คลิป YouTube ซับอังกฤษวันละ 15 นาที (5 วัน) + พูดแนะนำตัวเอง 30 วินาที" },
            { id: "w1_4", cat: "coding", skill: "js", xp: 25, text: "ให้ AI ตรวจโค้ด HTML ที่เขียนเองและอธิบายจุดที่ปรับให้สะอาดขึ้นได้" }
          ]
        },
        {
          week: 2,
          title: "CSS Layout (Flexbox / Grid) & Responsive",
          boss: false,
          prompt: "ช่วยอธิบาย CSS Box Model, Flexbox และ Grid ด้วยภาพเปรียบเทียบแบบงานออกแบบวิศวกรรม แล้วออกโจทย์ 3 ข้อให้ฉันจัดหน้าเว็บให้รองรับมือถือด้วยตัวเอง",
          tasks: [
            { id: "w2_1", cat: "coding", skill: "js", xp: 30, text: "เรียน CSS Box Model, Flexbox, Grid และ Media Queries (รองรับจอมือถือ)" },
            { id: "w2_2", cat: "handson", skill: "js", xp: 40, text: "แต่งหน้า Profile Page จากสัปดาห์ที่ 1 ให้สวยและเปิดบนมือถือไม่เพี้ยน" },
            { id: "w2_3", cat: "english", skill: "en", xp: 35, text: "พูดกับ AI Voice วันละ 10 นาที เล่ากิจวัตรทำงานที่โรงงาน (5 วัน)" },
            { id: "w2_4", cat: "coding", skill: "js", xp: 25, text: "ฝึก git init, add, commit, push ด้วยตัวเอง และเขียน Commit เป็นภาษาอังกฤษ" }
          ]
        },
        {
          week: 3,
          title: "Tailwind CSS & UI แบบมืออาชีพ",
          boss: false,
          prompt: "ช่วยปูพื้น Tailwind CSS เฉพาะคลาสที่ใช้บ่อย 80% (flex, grid, p/m, rounded, shadow, dark mode) แล้วพาฉันออกแบบหน้า Dashboard แสดงสถานะเครื่องจักร 4 เครื่อง",
          tasks: [
            { id: "w3_1", cat: "coding", skill: "js", xp: 30, text: "ฝึกใช้ Tailwind CSS (Spacing, Colors, Flex/Grid, Cards, Buttons)" },
            { id: "w3_2", cat: "handson", skill: "js", xp: 45, text: "สร้างหน้า Dashboard จำลองของโรงงาน (Static UI แสดงสถานะเครื่องจักร 4 เครื่อง)" },
            { id: "w3_3", cat: "english", skill: "en", xp: 35, text: "Shadowing คลิป Tech 5 วัน + อัดเสียงอธิบายหน้า Dashboard เป็นอังกฤษ 1 นาที" }
          ]
        },
        {
          week: 4,
          title: "BOSS เดือนที่ 1: Engineering Utility & Profile Page",
          boss: true,
          prompt: "ฉันพร้อมทำ Boss Project เดือนที่ 1 คือเว็บ Personal Portfolio + Engineering Reference Page ขึ้น GitHub Pages ช่วยรีวิวโครงสร้างไฟล์และตรวจโค้ดแบบ Senior Mentor ให้หน่อย",
          tasks: [
            { id: "w4_1", cat: "boss", skill: "js", xp: 100, text: "🏆 สร้างเว็บ Personal Portfolio + Engineering Reference Page ออนไลน์บน GitHub Pages" },
            { id: "w4_2", cat: "english", skill: "en", xp: 60, text: "🏆 อัดคลิปสั้น 1 นาที แนะนำตัวเองเป็นภาษาอังกฤษ (ชื่อ, เครื่องกล, งานปัจจุบัน, เป้าหมาย)" },
            { id: "w4_3", cat: "handson", skill: "js", xp: 25, text: "ทบทวนสิ่งที่ติดขัดในเดือนที่ 1 และจดสรุปในช่องบันทึกสัปดาห์นี้" }
          ]
        }
      ]
    },
    {
      month: 2,
      title: "เดือนที่ 2: JavaScript Core — หัวใจการเขียนโปรแกรมจริง",
      goal: "อ่านโค้ด JS ออกทั้งหมด เข้าใจ Logic, Array/Object, DOM และเรียก API เองได้",
      weeks: [
        {
          week: 5,
          title: "ตัวแปร, เงื่อนไข, ลูป, ฟังก์ชัน",
          boss: false,
          prompt: "ช่วยสอน JavaScript พื้นฐาน (let/const, if/else, loop, arrow function) และออกโจทย์ฝึกคิดทีละข้อรวม 15 ข้อ ห้ามเฉลยก่อนฉันส่งคำตอบ",
          tasks: [
            { id: "w5_1", cat: "coding", skill: "js", xp: 35, text: "เรียน let/const, Data Types, if/else, for loop, function และ Arrow Function" },
            { id: "w5_2", cat: "handson", skill: "js", xp: 45, text: "ทำโจทย์ JavaScript พื้นฐานด้วยตัวเองอย่างน้อย 15 ข้อ (คิดเองก่อน 10 นาที)" },
            { id: "w5_3", cat: "english", skill: "en", xp: 35, text: "ฝึกพูดศัพท์วิศวกรรม/โค้ด + คุย AI Voice วันละ 10 นาที (5 วัน)" }
          ]
        },
        {
          week: 6,
          title: "Array, Object & DOM Manipulation",
          boss: false,
          prompt: "ช่วยสอน .map(), .filter(), .find(), .reduce() และ DOM addEventListener โดยยกตัวอย่างข้อมูลเครื่องจักรในโรงงาน แล้วให้โจทย์ฉันสร้างเครื่องคิดเลขแปลงหน่วยวิศวกรรมเอง",
          tasks: [
            { id: "w6_1", cat: "coding", skill: "js", xp: 35, text: "เรียน Object, Array (.map, .filter, .find, .reduce) และ DOM Events" },
            { id: "w6_2", cat: "handson", skill: "js", xp: 50, text: "สร้างเครื่องคิดเลขวิศวกรรม / แปลงหน่วย (mm↔inch, Tolerance, Torque) คำนวณสดบนเว็บ" },
            { id: "w6_3", cat: "english", skill: "en", xp: 35, text: "Shadowing 5 วัน + พูดอธิบายการทำงานของเครื่องคิดเลขเป็นภาษาอังกฤษ 1 นาที" }
          ]
        },
        {
          week: 7,
          title: "LocalStorage, Async/Await & Fetch API",
          boss: false,
          prompt: "ช่วยอธิบาย JSON, localStorage, Promise, async/await และ fetch() แบบเห็นภาพจริง แล้วช่วยไกด์ให้ฉันทำ Checklist App ที่เซฟข้อมูลลงเครื่องได้เอง",
          tasks: [
            { id: "w7_1", cat: "coding", skill: "js", xp: 35, text: "เรียน JSON.stringify/parse, localStorage, Promise, async/await และ fetch()" },
            { id: "w7_2", cat: "handson", skill: "js", xp: 50, text: "สร้างเว็บ Checklist / Task Tracker (เพิ่ม-ลบ-ค้นหา-กรอง-เซฟลง localStorage)" },
            { id: "w7_3", cat: "english", skill: "en", xp: 35, text: "Roleplay กับ AI Voice: อธิบายปัญหาหน้างานที่เจอเป็นภาษาอังกฤษ (3 ครั้ง)" }
          ]
        },
        {
          week: 8,
          title: "BOSS เดือนที่ 2: Mini Inspection Check Sheet (Vanilla JS)",
          boss: true,
          prompt: "ฉันจะทำ Boss Project เดือนที่ 2 คือ Mini Inspection Check Sheet ด้วย Vanilla JS (กรอกค่า, เช็ก Pass/Fail ตาม Spec, เก็บประวัติ, Export CSV) ช่วยวางสเปกแล้วให้ฉันลงมือเขียนเองทีละโมดูล",
          tasks: [
            { id: "w8_1", cat: "boss", skill: "js", xp: 110, text: "🏆 สร้างเว็บ Mini Inspection Check Sheet (เช็ก Spec Pass/Fail + เก็บประวัติ + Export CSV)" },
            { id: "w8_2", cat: "coding", skill: "js", xp: 40, text: "ไล่อ่านโค้ดทุกบรรทัดในโปรเจคตัวเองจนอธิบายได้ครบทุกฟังก์ชัน" },
            { id: "w8_3", cat: "english", skill: "en", xp: 60, text: "🏆 อัดคลิป Demo 1.5 นาที อธิบาย Mini Check Sheet เป็นภาษาอังกฤษ" }
          ]
        }
      ]
    },
    {
      month: 3,
      title: "เดือนที่ 3: React + TypeScript — สกิลหลักตลาด Remote",
      goal: "สร้าง Web App แบบ Component เป็นระบบ และใช้ TypeScript จับบั๊กตั้งแต่ก่อนรัน",
      weeks: [
        {
          week: 9,
          title: "React พื้นฐาน (Component, Props, State)",
          boss: false,
          prompt: "ช่วยสอน React (Vite + JSX + Component + Props + useState) โดยเทียบกับ Vanilla JS ที่ฉันเพิ่งเรียน แล้วให้โจทย์แปลงเครื่องคิดเลขวิศวกรรมมาเป็น React",
          tasks: [
            { id: "w9_1", cat: "coding", skill: "react", xp: 35, text: "ตั้งโปรเจค Vite + React และเข้าใจ JSX, Component, Props, useState" },
            { id: "w9_2", cat: "handson", skill: "react", xp: 50, text: "แปลงเครื่องคิดเลขวิศวกรรมหรือ Checklist จากเดือนที่ 2 เป็น React Component" },
            { id: "w9_3", cat: "english", skill: "en", xp: 35, text: "อ่านเอกสาร react.dev ภาษาอังกฤษวันละ 1 หัวข้อ + Shadowing 5 วัน" }
          ]
        },
        {
          week: 10,
          title: "React Effects, Forms & Multi-Page Routing",
          boss: false,
          prompt: "ช่วยสอน useEffect, Controlled Forms และ React Router แบบใช้จริง พร้อมโจทย์สร้างแอป 3 หน้า (Dashboard / List / Detail) ที่ส่งข้อมูลข้ามหน้าได้",
          tasks: [
            { id: "w10_1", cat: "coding", skill: "react", xp: 35, text: "เรียน useEffect, Controlled Forms, การดึง API ใน React และ React Router" },
            { id: "w10_2", cat: "handson", skill: "react", xp: 50, text: "สร้างเว็บ 3 หน้า (Dashboard / List / Detail) ที่เชื่อมข้อมูลกันได้จริง" },
            { id: "w10_3", cat: "english", skill: "en", xp: 40, text: "ซ้อม Daily Standup กับ AI Voice ('Yesterday I..., Today I will..., Blocker is...') 5 วัน" }
          ]
        },
        {
          week: 11,
          title: "TypeScript สำหรับคนทำเว็บ",
          boss: false,
          prompt: "ช่วยสอน TypeScript สำหรับ React (interface, type, union, optional, Props typing) แบบกระชับ แล้วช่วยรีวิวตอนฉันแปลงโปรเจค React เป็น .tsx",
          tasks: [
            { id: "w11_1", cat: "coding", skill: "js", xp: 40, text: "เรียน Type พื้นฐาน (interface, type, Union, Optional ?, Props Typing)" },
            { id: "w11_2", cat: "handson", skill: "react", xp: 50, text: "แปลงโปรเจค React สัปดาห์ที่ 10 เป็น TypeScript (.tsx) จนไม่มี Error แดง" },
            { id: "w11_3", cat: "english", skill: "en", xp: 35, text: "ฝึกเขียน README และ Pull Request Description ภาษาอังกฤษให้ชัดเจน" }
          ]
        },
        {
          week: 12,
          title: "BOSS เดือนที่ 3: ระบบโรงงานเวอร์ชัน React + TypeScript",
          boss: true,
          prompt: "ฉันจะสร้างระบบ Job Request / Check Sheet เวอร์ชัน React + TypeScript + Tailwind แบบแยก Component สะอาด ช่วยออกแบบโครงสร้างโฟลเดอร์และตรวจ Code Quality ให้หน่อย",
          tasks: [
            { id: "w12_1", cat: "boss", skill: "react", xp: 120, text: "🏆 สร้างระบบโรงงานเวอร์ชัน React + TypeScript + Tailwind โครงสร้างสะอาดแยก Component ชัด" },
            { id: "w12_2", cat: "handson", skill: "react", xp: 50, text: "ปิด AI แล้วเพิ่มฟีเจอร์ใหม่ 1 อย่างด้วยมือตัวเอง (เช่น ตัวกรองสถานะ + ช่องค้นหา)" },
            { id: "w12_3", cat: "english", skill: "en", xp: 60, text: "🏆 พูดสรุปโครงสร้างโปรเจค React + TypeScript เป็นภาษาอังกฤษ 2 นาที" }
          ]
        }
      ]
    },
    {
      month: 4,
      title: "เดือนที่ 4: SQL Database + Backend API + Security",
      goal: "เข้าใจระบบหลังบ้าน ฐานข้อมูล SQL และระบบสิทธิ์ผู้ใช้ ซึ่งเป็นข้อสอบหลักงาน Remote",
      weeks: [
        {
          week: 13,
          title: "พื้นฐาน SQL & การออกแบบฐานข้อมูล",
          boss: false,
          prompt: "ช่วยสอน Relational Database (PK, FK, 1-to-Many) และ SQL (SELECT, INSERT, UPDATE, DELETE, JOIN) พร้อมให้โจทย์ออกแบบตารางระบบแจ้งซ่อมโรงงาน",
          tasks: [
            { id: "w13_1", cat: "coding", skill: "react", xp: 40, text: "เรียน SQL พื้นฐานผ่าน SQLBolt (SELECT, WHERE, INSERT, UPDATE, DELETE, JOIN)" },
            { id: "w13_2", cat: "handson", skill: "react", xp: 45, text: "ออกแบบ Database Schema ระบบแจ้งซ่อมโรงงาน (users, machines, tickets, check_logs)" },
            { id: "w13_3", cat: "english", skill: "en", xp: 35, text: "ฝึกอ่านโจทย์ SQL เป็นภาษาอังกฤษ + คุย AI Voice วันละ 10 นาที (5 วัน)" }
          ]
        },
        {
          week: 14,
          title: "Supabase (PostgreSQL) + Auth & Security (RLS)",
          boss: false,
          prompt: "ช่วยไกด์การเชื่อมโปรเจค React+TS เข้ากับ Supabase (PostgreSQL) พร้อมสอนหลักการ Row-Level Security (RLS) แยกสิทธิ์ User กับ Admin แบบปลอดภัย",
          tasks: [
            { id: "w14_1", cat: "coding", skill: "react", xp: 40, text: "เชื่อมโปรเจค React+TS เข้ากับ Supabase (PostgreSQL จริง) ทำระบบ Login/Logout" },
            { id: "w14_2", cat: "handson", skill: "react", xp: 50, text: "ตั้ง Row-Level Security (RLS) แยกสิทธิ์ User ทั่วไป vs Admin/Engineer จริง" },
            { id: "w14_3", cat: "english", skill: "en", xp: 35, text: "Shadowing คลิปอธิบาย System Design ระดับเริ่มต้น 5 วัน" }
          ]
        },
        {
          week: 15,
          title: "สร้าง Backend REST API เอง (Node.js หรือ Python FastAPI)",
          boss: false,
          prompt: "ช่วยสอนสร้าง REST API พื้นฐาน 4 Endpoints (GET/POST/PUT/DELETE) พร้อมอธิบาย HTTP Status Codes, Validation และวิธีทดสอบ API",
          tasks: [
            { id: "w15_1", cat: "coding", skill: "react", xp: 40, text: "เข้าใจ HTTP Methods, Status Codes (200/400/401/404/500), Validation" },
            { id: "w15_2", cat: "handson", skill: "react", xp: 50, text: "สร้าง REST API 4 Endpoint (CRUD) และทดสอบยิงผ่าน Postman / Thunder Client" },
            { id: "w15_3", cat: "english", skill: "en", xp: 40, text: "ฝึกพูดอธิบาย Frontend ↔ API ↔ Database เป็นภาษาอังกฤษแบบเข้าใจง่าย" }
          ]
        },
        {
          week: 16,
          title: "BOSS เดือนที่ 4: Full-Stack App พร้อม SQL + Auth + Role",
          boss: true,
          prompt: "ช่วยทำ Security & Architecture Review ให้ Full-Stack App ของฉัน (React+TS+Supabase/API) ตรวจว่ามีช่องโหว่ API Key หรือสิทธิ์ RLS ตรงไหนบ้าง",
          tasks: [
            { id: "w16_1", cat: "boss", skill: "react", xp: 130, text: "🏆 อัปเกรดระบบโรงงานเชื่อม PostgreSQL มี Login แยกสิทธิ์ บันทึก/แก้/ลบข้อมูลจริง" },
            { id: "w16_2", cat: "coding", skill: "react", xp: 40, text: "ตรวจ Security: ไม่มี secret key หลุดฝั่ง Frontend และ RLS/Rules แน่นหนา" },
            { id: "w16_3", cat: "english", skill: "en", xp: 60, text: "🏆 อัดคลิปอธิบาย Architecture (Frontend ↔ API ↔ DB) เป็นภาษาอังกฤษ 2 นาที" }
          ]
        }
      ]
    },
    {
      month: 5,
      title: "เดือนที่ 5: AI Engineering + มาตรฐาน Production",
      goal: "สร้างฟีเจอร์ AI จริงในแอป (LLM API + RAG) พร้อมมาตรฐาน Git Team & Testing",
      weeks: [
        {
          week: 17,
          title: "เรียกใช้ LLM API & Structured Output",
          boss: false,
          prompt: "ช่วยสอนวิธีเรียก Gemini API จากฝั่ง Backend อย่างปลอดภัย และบังคับ Structured JSON Output เพื่อทำฟีเจอร์สรุปรายงานปัญหาเครื่องจักรอัตโนมัติ",
          tasks: [
            { id: "w17_1", cat: "coding", skill: "ai", xp: 45, text: "เรียนเรียก Gemini / OpenAI API จากฝั่ง Backend และบังคับ Structured JSON Output" },
            { id: "w17_2", cat: "handson", skill: "ai", xp: 55, text: "สร้างฟีเจอร์ AI สรุปใบแจ้งซ่อม/วิเคราะห์สาเหตุเบื้องต้นจากข้อความสั้นๆ ของช่าง" },
            { id: "w17_3", cat: "english", skill: "en", xp: 35, text: "อ่าน Official API Docs เป็นภาษาอังกฤษ + คุย AI Voice 5 วัน" }
          ]
        },
        {
          week: 18,
          title: "RAG พื้นฐาน (AI ตอบจากคู่มือ SOP จริง)",
          boss: false,
          prompt: "ช่วยอธิบายหลักการ RAG (Chunking, Embedding, Retrieval) แบบเข้าใจง่าย และไกด์การสร้างหน้าแชทถาม-ตอบจากไฟล์คู่มือเครื่องจักร/SOP โดยอ้างอิงแหล่งที่มา",
          tasks: [
            { id: "w18_1", cat: "coding", skill: "ai", xp: 45, text: "เข้าใจแนวคิด RAG (Chunking, Embedding, Search) เพื่อลดอาการ AI ตอบมั่ว" },
            { id: "w18_2", cat: "handson", skill: "ai", xp: 55, text: "สร้างหน้าแชทถาม-ตอบจากคู่มือ SOP/มาตรฐานเครื่องจักรจำลอง" },
            { id: "w18_3", cat: "english", skill: "en", xp: 40, text: "ฝึกพูดอธิบาย Business Impact ของฟีเจอร์ AI เป็นตัวเลขเป็นภาษาอังกฤษ" }
          ]
        },
        {
          week: 19,
          title: "Git Team Workflow, Automated Testing & Debugging",
          boss: false,
          prompt: "ช่วยสอนการเขียน Automated Test ด้วย Vitest/Jest อย่างน้อย 5 เคส พร้อมสอนวิธีใช้ Chrome DevTools Network/Console จับบั๊กอย่างเป็นระบบ",
          tasks: [
            { id: "w19_1", cat: "coding", skill: "ai", xp: 40, text: "ฝึก Feature Branch → Pull Request → Merge และเขียน Test อย่างน้อย 5 เคส" },
            { id: "w19_2", cat: "handson", skill: "ai", xp: 45, text: "ฝึกอ่าน Stack Trace และใช้ DevTools Network/Console ไล่แก้บั๊กด้วยตัวเอง" },
            { id: "w19_3", cat: "english", skill: "en", xp: 45, text: "ซ้อมตอบคำถามสัมภาษณ์อังกฤษ: 'Tell me about a tough bug you fixed.'" }
          ]
        },
        {
          week: 20,
          title: "BOSS เดือนที่ 5: Flagship AI-Powered Industrial Web App",
          boss: true,
          prompt: "ช่วยตรวจ Flagship Project ของฉันให้พร้อมโชว์สมัครงาน (Architecture, README อังกฤษ, Impact Metrics, Live Demo Checklist)",
          tasks: [
            { id: "w20_1", cat: "boss", skill: "ai", xp: 150, text: "🏆 รวมทุกอย่างเป็น Flagship Project: TS + React + SQL + Auth + AI + Test + Live URL" },
            { id: "w20_2", cat: "handson", skill: "ai", xp: 45, text: "สรุป Impact Metrics (ลดเวลาทำงาน/ลดข้อผิดพลาดได้กี่ %) ใส่หน้าเว็บและ README" },
            { id: "w20_3", cat: "english", skill: "en", xp: 65, text: "🏆 เขียน README ภาษาอังกฤษระดับมืออาชีพ (Problem, Architecture, Tech Stack, Demo)" }
          ]
        }
      ]
    },
    {
      month: 6,
      title: "เดือนที่ 6: Portfolio, Resume, Mock Interview & เปิดเกมสมัครงาน Remote!",
      goal: "แปลงผลงาน 5 เดือนให้เป็นโปรไฟล์ที่บริษัท Remote เรียกสัมภาษณ์ และเริ่มลงสนามจริง",
      weeks: [
        {
          week: 21,
          title: "ปั้น Portfolio Website & GitHub Profile",
          boss: false,
          prompt: "ช่วยรีวิวหน้า Portfolio และ GitHub Profile ของฉันในมุมมอง Hiring Manager บริษัท Remote ว่าจุดไหนควรปรับให้ดูน่าเชื่อถือและโดดเด่นที่สุด",
          tasks: [
            { id: "w21_1", cat: "handson", skill: "ai", xp: 50, text: "ทำหน้า Portfolio ภาษาอังกฤษโชว์ 2 โปรเจคหลัก พร้อม Live Demo & GitHub Link" },
            { id: "w21_2", cat: "coding", skill: "ai", xp: 35, text: "จัดระเบียบ GitHub ปักหมุด 2-3 Repo ที่ดีที่สุด ไร้ไฟล์ขยะและไร้ Secret" },
            { id: "w21_3", cat: "english", skill: "en", xp: 55, text: "อัดคลิป Demo 2 นาทีสำหรับ Flagship Project พูดภาษาอังกฤษชัดๆ มั่นใจ" }
          ]
        },
        {
          week: 22,
          title: "Resume + LinkedIn สาย Tech/AI (ภาษาอังกฤษ)",
          boss: false,
          prompt: "ช่วยแปลงประสบการณ์ Design Engineer (Orbray) + โปรเจค Full-Stack/AI ของฉันให้เป็น Resume 1 หน้าภาษาอังกฤษแบบ ATS-friendly และร่าง Headline/About สำหรับ LinkedIn",
          tasks: [
            { id: "w22_1", cat: "handson", skill: "ai", xp: 50, text: "ทำ Resume 1 หน้าภาษาอังกฤษ (ATS-friendly) เน้นผลงานจริง + Tech Stack + ตัวเลข" },
            { id: "w22_2", cat: "handson", skill: "ai", xp: 40, text: "อัปเดต LinkedIn เป็นอังกฤษทั้งหมด และโพสต์แชร์โปรเจค Flagship พร้อมคลิป Demo" },
            { id: "w22_3", cat: "english", skill: "en", xp: 50, text: "ซ้อมตอบคำถาม HR ภาษาอังกฤษ 5 ข้อหลักจนพูดเป็นธรรมชาติ" }
          ]
        },
        {
          week: 23,
          title: "Mock Interview & ทดสอบตลาดจริง",
          boss: false,
          prompt: "ช่วยสวมบท Tech Lead บริษัท Remote สัมภาษณ์ฉันเป็นภาษาอังกฤษเต็มรูปแบบ 30 นาที (ถามทั้ง Behavioral, โปรเจคที่ทำ, JS/SQL/Debug) แล้วให้คะแนนพร้อมจุดปรับปรุงทีละข้อ",
          tasks: [
            { id: "w23_1", cat: "english", skill: "en", xp: 60, text: "ซ้อม Mock Interview (Tech + Behavioral) ภาษาอังกฤษกับ AI อย่างน้อย 3 รอบเต็ม" },
            { id: "w23_2", cat: "handson", skill: "ai", xp: 60, text: "ทดสอบตลาดจริง: เสนอรับทำมินิโปรเจค/ระบบงานเล็กๆ 1 งาน (SME/Freelance)" },
            { id: "w23_3", cat: "coding", skill: "js", xp: 45, text: "ฝึกทำโจทย์ JS / SQL / Debug ระดับสัมภาษณ์ Junior–Mid 15 ข้อ" }
          ]
        },
        {
          week: 24,
          title: "FINAL BOSS เดือนที่ 6: เปิดเกมสมัครงาน Remote แรก (เป้า 35K–55K)!",
          boss: true,
          prompt: "ช่วยวางแผนกลยุทธ์การสมัครงาน Remote 20-30 บริษัท (วิธีคัดบริษัท, จดหมายแนะนำตัวสั้นๆ, วิธีติดตามผล และวิธีปรับปรุงหลังการสัมภาษณ์แต่ละรอบ)",
          tasks: [
            { id: "w24_1", cat: "boss", skill: "ai", xp: 150, text: "🏆 คัดรายชื่อ 20–30 บริษัท Tech Remote (ไทย/เชียงใหม่/ต่างชาติ) และเริ่มส่งใบสมัครจริง" },
            { id: "w24_2", cat: "handson", skill: "ai", xp: 50, text: "สร้างตารางติดตามใบสมัครและจดทุกคำถามสัมภาษณ์เพื่ออัปเกรดตัวเองทุกสัปดาห์" },
            { id: "w24_3", cat: "english", skill: "en", xp: 70, text: "🏆 ประเมินผลครบ 6 เดือน ฉลองความก้าวหน้า และตั้งเป้าเฟสถัดไปสู่ 100K+" }
          ]
        }
      ]
    }
  ];

  // State management
  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      completedTasks: {},
      weekNotes: {},
      collapsedWeeks: {},
      dailyLogs: {}, // { 'YYYY-MM-DD': { code: true, shadow: true, ... } }
      bonusXp: 0,
      theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
      sound: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let activeMonth = "all";
  let activeFilter = "all";
  let lastRankLevel = 1;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  // Audio feedback via Web Audio API
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = type === "boss"
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === "timer"
          ? [659.25, 783.99, 1046.5]
          : [587.33, 880];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "boss" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.3);
      });
    } catch (e) {
      // ignore audio errors
    }
  }

  // Confetti Engine
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let confettiPieces = [];
  let confettiAnim = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const reduceMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  // Keeps the visual "active" class and the screen-reader pressed state in sync.
  function markActive(nodes, activeEl) {
    nodes.forEach((n) => {
      n.classList.toggle("active", n === activeEl);
      n.setAttribute("aria-pressed", String(n === activeEl));
    });
  }

  function launchConfetti(count) {
    if (!canvas || !ctx || reduceMotion.matches) return;
    const colors = ["#38bdf8", "#a855f7", "#10b981", "#fbbf24", "#f43f5e", "#ffffff"];
    for (let i = 0; i < (count || 80); i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 120,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        life: 160 + Math.random() * 60
      });
    }
    if (!confettiAnim) animateConfetti();
  }

  function animateConfetti() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < canvas.height + 30);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.rot += p.vrot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (confettiPieces.length > 0) {
      confettiAnim = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnim = null;
    }
  }

  // Toast
  function showToast(message, isBoss) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast" + (isBoss ? " boss" : "");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  // Calculations
  function getAllTasks() {
    const list = [];
    MONTHS.forEach((m) => {
      m.weeks.forEach((w) => {
        w.tasks.forEach((t) => list.push({ ...t, month: m.month, week: w.week, bossWeek: w.boss }));
      });
    });
    return list;
  }

  function calculateStreak() {
    const dates = Object.keys(state.dailyLogs).filter((dateKey) => {
      const log = state.dailyLogs[dateKey];
      return log && Object.values(log).some(Boolean);
    }).sort();

    if (dates.length === 0) return 0;

    let streak = 0;
    const cursor = new Date();
    const todayKey = getTodayKey();
    const hasToday = dates.includes(todayKey);
    if (!hasToday) {
      cursor.setDate(cursor.getDate() - 1);
    }

    while (true) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, "0");
      const d = String(cursor.getDate()).padStart(2, "0");
      const key = `${y}-${m}-${d}`;
      if (dates.includes(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function computeMetrics() {
    const allTasks = getAllTasks();
    let taskXp = 0;
    let doneCount = 0;
    let bossDone = 0;

    const skills = {
      js: { done: 0, total: 0 },
      react: { done: 0, total: 0 },
      ai: { done: 0, total: 0 },
      en: { done: 0, total: 0 }
    };

    allTasks.forEach((t) => {
      if (skills[t.skill]) skills[t.skill].total += 1;
      if (state.completedTasks[t.id]) {
        taskXp += t.xp;
        doneCount += 1;
        if (skills[t.skill]) skills[t.skill].done += 1;
      }
    });

    MONTHS.forEach((m) => {
      const bossWeek = m.weeks.find((w) => w.boss);
      if (bossWeek && bossWeek.tasks.every((t) => state.completedTasks[t.id])) {
        bossDone += 1;
      }
    });

    let dailyXp = 0;
    Object.values(state.dailyLogs).forEach((dayLog) => {
      DAILY_HABITS.forEach((h) => {
        if (dayLog && dayLog[h.id]) dailyXp += h.xp;
      });
    });

    const totalXp = taskXp + dailyXp + (state.bonusXp || 0);
    let rank = RANKS[0];
    let nextRank = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (totalXp >= RANKS[i].minXp) {
        rank = RANKS[i];
        nextRank = RANKS[i + 1] || null;
      }
    }

    const overallPct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

    return {
      totalXp,
      doneCount,
      totalTasks: allTasks.length,
      overallPct,
      bossDone,
      streak: calculateStreak(),
      rank,
      nextRank,
      skills
    };
  }

  // Rendering
  function renderHUD() {
    const m = computeMetrics();

    if (m.rank.level > lastRankLevel) {
      showToast(`🎉 LEVEL UP! Lv.${m.rank.level} ${m.rank.icon} ${m.rank.title}`, true);
      launchConfetti(110);
      playTone("boss");
    }
    lastRankLevel = m.rank.level;

    document.getElementById("rank-badge").textContent = `Lv.${m.rank.level} ${m.rank.icon} ${m.rank.title}`;

    if (m.nextRank) {
      const span = m.nextRank.minXp - m.rank.minXp;
      const into = m.totalXp - m.rank.minXp;
      const pct = Math.min(100, Math.round((into / span) * 100));
      document.getElementById("xp-text").textContent = `${m.totalXp} / ${m.nextRank.minXp} XP (อีก ${m.nextRank.minXp - m.totalXp} XP)`;
      document.getElementById("xp-bar-fill").style.width = `${pct}%`;
    } else {
      document.getElementById("xp-text").textContent = `${m.totalXp} XP — MAX RANK! 👑`;
      document.getElementById("xp-bar-fill").style.width = "100%";
    }

    document.getElementById("stat-xp").textContent = m.totalXp;
    document.getElementById("stat-quests").textContent = `${m.doneCount}/${m.totalTasks}`;
    document.getElementById("stat-bosses").textContent = `${m.bossDone}/6`;
    document.getElementById("stat-streak").textContent = `${m.streak} วัน`;
    document.getElementById("overall-pct").textContent = `${m.overallPct}% ของแผน 6 เดือน`;

    // Salary milestones visual
    const ms1 = document.getElementById("ms-1");
    const ms2 = document.getElementById("ms-2");
    const ms3 = document.getElementById("ms-3");
    const ms4 = document.getElementById("ms-4");
    [ms1, ms2, ms3, ms4].forEach((el) => el && el.classList.remove("active", "current"));
    if (ms1) ms1.classList.add("active");
    if (m.overallPct >= 100) {
      if (ms2) ms2.classList.add("active");
      if (ms3) ms3.classList.add("current");
    } else if (m.overallPct >= 50) {
      if (ms2) ms2.classList.add("current");
    } else {
      if (ms1) ms1.classList.add("current");
    }

    // Skill bars
    ["js", "react", "ai", "en"].forEach((key) => {
      const s = m.skills[key];
      const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
      const bar = document.getElementById(`skill-bar-${key}`);
      const lbl = document.getElementById(`skill-pct-${key}`);
      if (bar) bar.style.width = `${pct}%`;
      if (lbl) lbl.textContent = `${pct}% (${s.done}/${s.total})`;
    });
  }

  function renderDailyHabits() {
    const container = document.getElementById("daily-habits-grid");
    const todayKey = getTodayKey();
    const todayLog = state.dailyLogs[todayKey] || {};
    document.getElementById("today-date-label").textContent = `วันนี้ (${todayKey})`;

    container.innerHTML = "";
    DAILY_HABITS.forEach((h) => {
      const done = Boolean(todayLog[h.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.habit = h.id;
      btn.className = "habit-btn" + (done ? " done" : "");
      btn.setAttribute("aria-pressed", String(done));
      btn.innerHTML = `
        <span class="habit-check">${done ? "✓" : ""}</span>
        <span>${h.label}</span>
        <span class="habit-xp">+${h.xp}</span>
      `;
      btn.addEventListener("click", () => {
        if (!state.dailyLogs[todayKey]) state.dailyLogs[todayKey] = {};
        const nextVal = !state.dailyLogs[todayKey][h.id];
        state.dailyLogs[todayKey][h.id] = nextVal;
        saveState();
        renderDailyHabits();
        renderHUD();
        const again = container.querySelector(`[data-habit="${h.id}"]`);
        if (again) again.focus();
        if (nextVal) {
          playTone("check");
          const allDoneToday = DAILY_HABITS.every((item) => state.dailyLogs[todayKey][item.id]);
          if (allDoneToday) {
            showToast("🔥 ครบภารกิจประจำวัน 100%! สุดยอดมาก!", true);
            launchConfetti(60);
            playTone("boss");
          } else {
            showToast(`+${h.xp} XP! เก็บวินัยวันนี้สำเร็จ`);
          }
        }
      });
      container.appendChild(btn);
    });
  }

  function getCategoryBadge(cat) {
    if (cat === "coding") return '<span class="cat-badge cat-coding">💻 Coding</span>';
    if (cat === "handson") return '<span class="cat-badge cat-handson">🛠️ Hands-on</span>';
    if (cat === "english") return '<span class="cat-badge cat-english">🗣️ English</span>';
    return '<span class="cat-badge cat-boss">🏆 Boss</span>';
  }

  function renderRoadmap() {
    const container = document.getElementById("roadmap-container");
    container.innerHTML = "";

    let visibleWeeksCount = 0;

    MONTHS.forEach((monthObj) => {
      if (activeMonth !== "all" && Number(activeMonth) !== monthObj.month) return;

      const monthTasks = monthObj.weeks.flatMap((w) => w.tasks);
      const monthDone = monthTasks.filter((t) => state.completedTasks[t.id]).length;
      const monthPct = Math.round((monthDone / monthTasks.length) * 100);

      const weeksHtmlNodes = [];

      monthObj.weeks.forEach((w) => {
        const filteredTasks = w.tasks.filter((t) => {
          if (activeFilter === "all") return true;
          if (activeFilter === "todo") return !state.completedTasks[t.id];
          return t.cat === activeFilter;
        });

        if (filteredTasks.length === 0) return;
        visibleWeeksCount += 1;

        const weekDoneCount = w.tasks.filter((t) => state.completedTasks[t.id]).length;
        const weekPct = Math.round((weekDoneCount / w.tasks.length) * 100);
        const isWeekComplete = weekDoneCount === w.tasks.length;
        const isCollapsed = Boolean(state.collapsedWeeks[w.week]);

        const card = document.createElement("article");
        card.id = `week-card-${w.week}`;
        card.className = "week-card"
          + (w.boss ? " boss-week" : "")
          + (isWeekComplete ? " completed" : "")
          + (isCollapsed ? " collapsed" : "");

        const head = document.createElement("div");
        head.className = "week-head";
        head.innerHTML = `
          <div>
            <div class="week-tag-row">
              <span class="week-num">${w.boss ? "🏆 " : ""}WEEK ${w.week}</span>
              <span class="week-status-pill">${isWeekComplete ? "✓ เคลียร์แล้ว" : `${weekDoneCount}/${w.tasks.length} ภารกิจ`}</span>
            </div>
            <h3 class="week-title">${w.title}</h3>
          </div>
          <span class="week-chevron" aria-hidden="true">▼</span>
        `;
        head.setAttribute("role", "button");
        head.tabIndex = 0;
        head.setAttribute("aria-expanded", String(!isCollapsed));
        head.setAttribute("aria-controls", `week-body-${w.week}`);
        const toggleWeek = () => {
          state.collapsedWeeks[w.week] = !state.collapsedWeeks[w.week];
          saveState();
          card.classList.toggle("collapsed");
          head.setAttribute("aria-expanded", String(!state.collapsedWeeks[w.week]));
        };
        head.addEventListener("click", toggleWeek);
        head.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleWeek();
          }
        });

        const miniBar = document.createElement("div");
        miniBar.className = "week-mini-bar";
        miniBar.innerHTML = `<div class="week-mini-fill" style="width:${weekPct}%"></div>`;

        const body = document.createElement("div");
        body.className = "week-body";
        body.id = `week-body-${w.week}`;

        const ul = document.createElement("ul");
        ul.className = "task-list";

        filteredTasks.forEach((t) => {
          const isDone = Boolean(state.completedTasks[t.id]);
          const li = document.createElement("li");
          li.className = "task-item" + (isDone ? " done" : "");

          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.checked = isDone;
          checkbox.id = `chk-${t.id}`;
          checkbox.setAttribute("aria-label", t.text);

          const content = document.createElement("div");
          content.className = "task-content";
          content.innerHTML = `
            <div class="task-meta">
              ${getCategoryBadge(t.cat)}
              <span class="xp-tag">+${t.xp} XP</span>
            </div>
            <div class="task-text">${t.text}</div>
          `;

          const toggleTask = () => {
            const wasWeekDone = w.tasks.every((item) => state.completedTasks[item.id]);
            const nextState = !state.completedTasks[t.id];
            if (nextState) {
              state.completedTasks[t.id] = true;
            } else {
              delete state.completedTasks[t.id];
            }
            saveState();

            const nowWeekDone = w.tasks.every((item) => state.completedTasks[item.id]);
            if (nextState) {
              if (!wasWeekDone && nowWeekDone) {
                playTone("boss");
                launchConfetti(w.boss ? 120 : 65);
                showToast(
                  w.boss
                    ? `🏆 ปราบบอสเดือนที่ ${monthObj.month} สำเร็จ! (+${t.xp} XP)`
                    : `🎉 เคลียร์สัปดาห์ที่ ${w.week} ครบ 100%!`,
                  w.boss
                );
              } else {
                playTone("check");
                showToast(`+${t.xp} XP! ไปต่อได้เลย`);
              }
            }

            renderHUD();
            renderRoadmap();
            // The list was rebuilt; put focus back where the user was.
            const again = document.getElementById(`chk-${t.id}`);
            if (again) again.focus({ preventScroll: true });
          };

          checkbox.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleTask();
          });
          li.addEventListener("click", () => toggleTask());

          li.appendChild(checkbox);
          li.appendChild(content);
          ul.appendChild(li);
        });

        const footer = document.createElement("div");
        footer.className = "week-footer";

        const tutorBox = document.createElement("div");
        tutorBox.className = "tutor-box";
        tutorBox.innerHTML = `
          <div class="tutor-top">
            <span class="tutor-label">🤖 AI Tutor Prompt สัปดาห์นี้</span>
            <button type="button" class="copy-prompt-btn">📋 คัดลอก Prompt</button>
          </div>
          <p class="tutor-text">${w.prompt}</p>
        `;
        const copyBtn = tutorBox.querySelector(".copy-prompt-btn");
        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(w.prompt).then(() => {
              showToast("📋 คัดลอก Prompt แล้ว เอาไปวางใน AI ได้เลย!");
            }).catch(() => {
              fallbackCopy(w.prompt);
            });
          } else {
            fallbackCopy(w.prompt);
          }
        });

        const note = document.createElement("textarea");
        note.className = "note-input";
        note.setAttribute("aria-label", `บันทึกของสัปดาห์ที่ ${w.week}`);
        note.placeholder = "📝 บันทึกสิ่งที่ได้เรียนรู้ / ลิงก์ GitHub Repo ของสัปดาห์นี้...";
        note.value = state.weekNotes[w.week] || "";
        note.addEventListener("input", () => {
          state.weekNotes[w.week] = note.value;
          saveState();
        });

        footer.appendChild(tutorBox);
        footer.appendChild(note);
        body.appendChild(ul);
        body.appendChild(footer);

        card.appendChild(head);
        card.appendChild(miniBar);
        card.appendChild(body);
        weeksHtmlNodes.push(card);
      });

      if (weeksHtmlNodes.length === 0) return;

      const section = document.createElement("section");
      section.className = "month-group";
      section.innerHTML = `
        <div class="month-header">
          <div>
            <h2>${monthObj.title}</h2>
            <p>🎯 เป้าหมาย: ${monthObj.goal}</p>
          </div>
          <span class="month-badge">${monthPct}% (${monthDone}/${monthTasks.length})</span>
        </div>
      `;
      const grid = document.createElement("div");
      grid.className = "weeks-grid";
      weeksHtmlNodes.forEach((n) => grid.appendChild(n));
      section.appendChild(grid);
      container.appendChild(section);
    });

    if (visibleWeeksCount === 0) {
      container.innerHTML = `
        <div class="empty-state">
          🎉 ไม่มีภารกิจค้างในตัวกรองนี้แล้ว! ลองเปลี่ยนตัวกรองเพื่อดูภารกิจทั้งหมดครับ
        </div>
      `;
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("📋 คัดลอก Prompt แล้ว เอาไปวางใน AI ได้เลย!");
    } catch (e) {
      showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาก๊อปข้อความด้านบน");
    }
    ta.remove();
  }

  // Focus Timer (Pomodoro)
  // Counts down to a fixed end time (saved to localStorage), so a throttled
  // background tab, a locked phone or a reload doesn't make it drift or vanish.
  const TIMER_KEY = "roadmap_100k_timer_v1";
  let timerDuration = 25 * 60;
  let timerRemaining = timerDuration;
  let timerEndAt = 0;
  let timerInterval = null;
  let timerModeLabel = "💻 โค้ด 25 นาที";

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    document.getElementById("timer-display").textContent = formatTime(timerRemaining);
    if (timerInterval) {
      document.title = `⏱ ${formatTime(timerRemaining)} | Quest to 100K`;
    } else {
      document.title = "Quest to 100K | แผน 6 เดือน Remote Tech & AI";
    }
  }

  function saveTimer() {
    try {
      if (timerEndAt) {
        localStorage.setItem(TIMER_KEY, JSON.stringify({ endAt: timerEndAt, duration: timerDuration, label: timerModeLabel }));
      } else {
        localStorage.removeItem(TIMER_KEY);
      }
    } catch (e) {
      // ignore storage errors
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerEndAt = 0;
    saveTimer();
    document.getElementById("timer-start-btn").textContent = "▶ เริ่มโฟกัส";
    updateTimerUI();
  }

  function finishTimer() {
    stopTimer();
    timerRemaining = timerDuration;
    updateTimerUI();
    state.bonusXp = (state.bonusXp || 0) + 15;
    saveState();
    renderHUD();
    playTone("timer");
    launchConfetti(50);
    const msg = `⏱ จบรอบ "${timerModeLabel}" สำเร็จ! รับโบนัส +15 XP`;
    showToast(msg, true);
    if (document.hidden && "Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("Quest to 100K", { body: msg });
      } catch (e) {
        // some mobile browsers only allow notifications from a service worker
      }
    }
  }

  function tick() {
    timerRemaining = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
    if (timerRemaining <= 0) {
      finishTimer();
    } else {
      updateTimerUI();
    }
  }

  function runTimer(endAt) {
    timerEndAt = endAt;
    saveTimer();
    document.getElementById("timer-start-btn").textContent = "⏸ หยุดชั่วคราว";
    timerInterval = setInterval(tick, 1000);
    tick();
  }

  function initTimer() {
    const presets = document.querySelectorAll(".preset-btn");
    presets.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        stopTimer();
        markActive(presets, btn);
        timerDuration = Number(btn.dataset.mins) * 60;
        timerRemaining = timerDuration;
        timerModeLabel = btn.textContent.trim();
        updateTimerUI();
      });
    });

    document.getElementById("timer-start-btn").addEventListener("click", () => {
      if (timerInterval) {
        stopTimer();
        return;
      }
      if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(() => {});
      }
      runTimer(Date.now() + timerRemaining * 1000);
    });

    document.getElementById("timer-reset-btn").addEventListener("click", () => {
      stopTimer();
      timerRemaining = timerDuration;
      updateTimerUI();
    });

    // Resume a round that was running before a reload (or award it if it ended meanwhile).
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(TIMER_KEY) || "null");
    } catch (e) {
      saved = null;
    }
    if (saved && saved.endAt && saved.duration) {
      timerDuration = saved.duration;
      timerRemaining = timerDuration;
      timerModeLabel = saved.label || timerModeLabel;
      const match = Array.from(presets).find((b) => Number(b.dataset.mins) * 60 === timerDuration);
      if (match) markActive(presets, match);
      runTimer(saved.endAt);
    }
  }

  // Controls & Toolbar
  function initControls() {
    // Theme
    const applyTheme = () => {
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("theme-toggle-btn").textContent =
        state.theme === "dark" ? "☀️ โหมดสว่าง" : "🌙 โหมดมืด";
    };
    applyTheme();
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Sound
    const applySound = () => {
      document.getElementById("sound-toggle-btn").textContent =
        state.sound ? "🔊 เสียง: เปิด" : "🔇 เสียง: ปิด";
    };
    applySound();
    document.getElementById("sound-toggle-btn").addEventListener("click", () => {
      state.sound = !state.sound;
      saveState();
      applySound();
      if (state.sound) playTone("check");
    });

    // Month tabs
    const monthTabs = document.getElementById("month-tabs");
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "tab-btn active";
    allBtn.setAttribute("aria-pressed", "true");
    allBtn.dataset.month = "all";
    allBtn.textContent = "🗺️ ทั้งหมด 6 เดือน";
    monthTabs.appendChild(allBtn);

    MONTHS.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn";
      btn.setAttribute("aria-pressed", "false");
      btn.dataset.month = String(m.month);
      btn.textContent = `เดือน ${m.month}`;
      monthTabs.appendChild(btn);
    });

    monthTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      markActive(monthTabs.querySelectorAll(".tab-btn"), btn);
      activeMonth = btn.dataset.month;
      renderRoadmap();
    });

    // Filter pills
    const filterPills = document.getElementById("filter-pills");
    filterPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      markActive(filterPills.querySelectorAll(".pill"), pill);
      activeFilter = pill.dataset.filter;
      renderRoadmap();
    });

    // Jump to next incomplete week
    document.getElementById("jump-next-btn").addEventListener("click", () => {
      activeMonth = "all";
      activeFilter = "all";
      markActive(monthTabs.querySelectorAll(".tab-btn"), monthTabs.querySelector('[data-month="all"]'));
      markActive(filterPills.querySelectorAll(".pill"), filterPills.querySelector('[data-filter="all"]'));

      let targetWeek = 1;
      for (const m of MONTHS) {
        for (const w of m.weeks) {
          if (w.tasks.some((t) => !state.completedTasks[t.id])) {
            targetWeek = w.week;
            state.collapsedWeeks[w.week] = false;
            saveState();
            break;
          }
        }
        if (targetWeek > 1 || MONTHS[0].weeks[0].tasks.some((t) => !state.completedTasks[t.id])) {
          break;
        }
      }

      renderRoadmap();
      const el = document.getElementById(`week-card-${targetWeek}`);
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
        showToast(`🎯 พามาที่สัปดาห์ที่ ${targetWeek} (ภารกิจปัจจุบัน)`);
      }
    });

    // Expand / Collapse all
    document.getElementById("expand-all-btn").addEventListener("click", () => {
      state.collapsedWeeks = {};
      saveState();
      renderRoadmap();
    });

    document.getElementById("collapse-all-btn").addEventListener("click", () => {
      MONTHS.forEach((m) => m.weeks.forEach((w) => {
        state.collapsedWeeks[w.week] = true;
      }));
      saveState();
      renderRoadmap();
    });

    // Backup Export
    document.getElementById("export-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `roadmap-100k-backup-${getTodayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("💾 ดาวน์โหลดไฟล์ Backup เรียบร้อย");
    });

    // Backup Import
    const fileInput = document.getElementById("import-file-input");
    document.getElementById("import-btn").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== "object" || typeof parsed.completedTasks !== "object") {
            throw new Error("not a backup");
          }
          if (!confirm("ข้อมูลในเครื่องนี้จะถูกแทนที่ด้วยไฟล์ Backup ทั้งหมด ดำเนินการต่อไหมครับ?")) return;
          state = Object.assign(defaultState(), parsed);
          saveState();
          applyTheme();
          applySound();
          renderHUD();
          renderDailyHabits();
          renderRoadmap();
          showToast("📂 กู้คืนข้อมูลความคืบหน้าสำเร็จ!", true);
        } catch (err) {
          showToast("❌ ไฟล์ Backup ไม่ถูกต้อง");
        }
      };
      reader.readAsText(file);
      fileInput.value = "";
    });

    // Reset
    document.getElementById("reset-btn").addEventListener("click", () => {
      if (!confirm("ต้องการล้างความคืบหน้าทั้งหมดเพื่อเริ่มนับ 1 ใหม่ใช่ไหมครับ?")) return;
      state = defaultState();
      lastRankLevel = 1;
      saveState();
      applyTheme();
      applySound();
      renderHUD();
      renderDailyHabits();
      renderRoadmap();
      showToast("🔄 รีเซ็ตข้อมูลเรียบร้อย พร้อมลุยใหม่!");
    });
  }

  // Boot
  const initial = computeMetrics();
  lastRankLevel = initial.rank.level;
  initControls();
  initTimer();
  renderHUD();
  renderDailyHabits();
  renderRoadmap();
})();
