(function () {
  "use strict";

  const STORAGE_KEY = "roadmap_100k_quest_v1";

  const RANKS = [
    { level: 1, minXp: 0, title: "Code Apprentice" },
    { level: 2, minXp: 250, title: "HTML & CSS Forger" },
    { level: 3, minXp: 600, title: "JS Mechanic" },
    { level: 4, minXp: 1050, title: "React Builder" },
    { level: 5, minXp: 1550, title: "SQL & API Architect" },
    { level: 6, minXp: 2100, title: "AI Systems Crafter" },
    { level: 7, minXp: 2650, title: "Remote Ready" },
    { level: 8, minXp: 3200, title: "100K Challenger" }
  ];

  // Sized to fit 1 hour a day: 35 + 10 + 10 + 5 minutes.
  const DAILY_HABITS = [
    { id: "code", label: "โค้ดเอง / แกะโค้ด (35 นาที)", xp: 15 },
    { id: "shadow", label: "Shadowing อังกฤษออกเสียง (10 นาที)", xp: 15 },
    { id: "voice", label: "พูดคุยกับ AI Voice (10 นาที)", xp: 15 },
    { id: "log", label: "สรุปสิ่งที่เรียนจากความจำ ไม่เปิดดู (5 นาที)", xp: 10 }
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
          prompt: "ฉันเริ่มเรียนเขียนเว็บจาก 0 ช่วยสอน HTML5 พื้นฐาน (Semantic tags, form, table) แบบเข้าใจง่าย พร้อมให้โจทย์สร้างหน้า Resume ส่วนตัวทีละขั้นโดยไม่เฉลยโค้ดทั้งหมดในทีเดียว",
          tasks: [
            { id: "w1_1", cat: "coding", skill: "js", xp: 30, text: "เรียน HTML5 พื้นฐาน (div, section, form, input, button, table) จากคลิปภาษาไทยในส่วน เรียนภาษาไทย ด้านล่าง" },
            { id: "w1_2", cat: "handson", skill: "js", xp: 40, text: "พิมพ์สร้างหน้า Resume/Profile Page ด้วย HTML ล้วน 100% ด้วยตัวเอง" },
            { id: "w1_3", cat: "english", skill: "en", xp: 35, text: "Shadowing คลิป YouTube ซับอังกฤษวันละ 15 นาที (5 วัน) + พูดแนะนำตัวเอง 30 วินาที" },
            { id: "w1_4", cat: "coding", skill: "js", xp: 25, text: "ให้ AI ตรวจโค้ด HTML ที่เขียนเองและอธิบายจุดที่ปรับให้สะอาดขึ้นได้" }
          ]
        },
        {
          week: 2,
          title: "CSS Layout (Flexbox / Grid) & Responsive",
          boss: false,
          prompt: "ช่วยอธิบาย CSS Box Model, Flexbox และ Grid ด้วยภาพเปรียบเทียบจากชีวิตจริง แล้วออกโจทย์ 3 ข้อให้ฉันจัดหน้าเว็บให้รองรับมือถือด้วยตัวเอง",
          tasks: [
            { id: "w2_1", cat: "coding", skill: "js", xp: 30, text: "เรียน CSS Box Model, Flexbox, Grid และ Media Queries (รองรับจอมือถือ)" },
            { id: "w2_2", cat: "handson", skill: "js", xp: 40, text: "แต่งหน้า Profile Page จากสัปดาห์ที่ 1 ให้สวยและเปิดบนมือถือไม่เพี้ยน" },
            { id: "w2_3", cat: "english", skill: "en", xp: 35, text: "พูดกับ AI Voice วันละ 10 นาที เล่ากิจวัตรการทำงานของตัวเอง (5 วัน)" },
            { id: "w2_4", cat: "coding", skill: "js", xp: 25, text: "ฝึก git init, add, commit, push ด้วยตัวเอง และเขียน Commit เป็นภาษาอังกฤษ" }
          ]
        },
        {
          week: 3,
          title: "Tailwind CSS & UI แบบมืออาชีพ",
          boss: false,
          prompt: "ช่วยปูพื้น Tailwind CSS เฉพาะคลาสที่ใช้บ่อย 80% (flex, grid, p/m, rounded, shadow, dark mode) แล้วพาฉันออกแบบหน้า Dashboard แสดงสถานะงาน 4 รายการ จากงานที่ฉันทำอยู่",
          tasks: [
            { id: "w3_1", cat: "coding", skill: "js", xp: 30, text: "ฝึกใช้ Tailwind CSS (Spacing, Colors, Flex/Grid, Cards, Buttons)" },
            { id: "w3_2", cat: "handson", skill: "js", xp: 45, text: "สร้างหน้า Dashboard จำลองจากงานของตัวเอง (Static UI แสดงสถานะงาน 4 รายการ)" },
            { id: "w3_3", cat: "english", skill: "en", xp: 35, text: "Shadowing คลิป Tech 5 วัน + อัดเสียงอธิบายหน้า Dashboard เป็นอังกฤษ 1 นาที" }
          ]
        },
        {
          week: 4,
          title: "BOSS เดือนที่ 1: Portfolio & Reference Page",
          boss: true,
          prompt: "ฉันพร้อมทำ Boss Project เดือนที่ 1 คือเว็บ Personal Portfolio + Reference Page จากความรู้สายงานของฉัน ขึ้น GitHub Pages ช่วยรีวิวโครงสร้างไฟล์และตรวจโค้ดแบบ Senior Mentor ให้หน่อย",
          tasks: [
            { id: "w4_1", cat: "boss", skill: "js", xp: 100, text: "สร้างเว็บ Personal Portfolio + Reference Page (ความรู้สายงานของตัวเอง) ออนไลน์บน GitHub Pages" },
            { id: "w4_2", cat: "english", skill: "en", xp: 60, text: "อัดคลิปสั้น 1 นาที แนะนำตัวเองเป็นภาษาอังกฤษ (ชื่อ, พื้นฐานเดิม, งานปัจจุบัน, เป้าหมาย)" },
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
            { id: "w5_3", cat: "english", skill: "en", xp: 35, text: "ฝึกพูดศัพท์สายงาน/โค้ด + คุย AI Voice วันละ 10 นาที (5 วัน)" }
          ]
        },
        {
          week: 6,
          title: "Array, Object & DOM Manipulation",
          boss: false,
          prompt: "ช่วยสอน .map(), .filter(), .find(), .reduce() และ DOM addEventListener โดยยกตัวอย่างข้อมูลจากงานที่ฉันทำอยู่ แล้วให้โจทย์ฉันสร้างเครื่องคิดเลข/ตัวแปลงหน่วยที่ใช้ในงานเอง",
          tasks: [
            { id: "w6_1", cat: "coding", skill: "js", xp: 35, text: "เรียน Object, Array (.map, .filter, .find, .reduce) และ DOM Events" },
            { id: "w6_2", cat: "handson", skill: "js", xp: 50, text: "สร้างเครื่องคิดเลข / ตัวแปลงหน่วยที่ใช้ในงานของตัวเอง (เช่น mm↔inch, ค่าเงิน, เวลา) คำนวณสดบนเว็บ" },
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
            { id: "w8_1", cat: "boss", skill: "js", xp: 110, text: "สร้างเว็บ Mini Inspection Check Sheet (เช็ก Spec Pass/Fail + เก็บประวัติ + Export CSV)" },
            { id: "w8_2", cat: "coding", skill: "js", xp: 40, text: "ไล่อ่านโค้ดทุกบรรทัดในโปรเจคตัวเองจนอธิบายได้ครบทุกฟังก์ชัน" },
            { id: "w8_3", cat: "english", skill: "en", xp: 60, text: "อัดคลิป Demo 1.5 นาที อธิบาย Mini Check Sheet เป็นภาษาอังกฤษ" }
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
          prompt: "ช่วยสอน React (Vite + JSX + Component + Props + useState) โดยเทียบกับ Vanilla JS ที่ฉันเพิ่งเรียน แล้วให้โจทย์แปลงเครื่องคิดเลขจากเดือนที่ 2 มาเป็น React",
          tasks: [
            { id: "w9_1", cat: "coding", skill: "react", xp: 35, text: "ตั้งโปรเจค Vite + React และเข้าใจ JSX, Component, Props, useState" },
            { id: "w9_2", cat: "handson", skill: "react", xp: 50, text: "แปลงเครื่องคิดเลขหรือ Checklist จากเดือนที่ 2 เป็น React Component" },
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
          title: "BOSS เดือนที่ 3: ระบบติดตามงานเวอร์ชัน React + TypeScript",
          boss: true,
          prompt: "ฉันจะสร้างระบบ Job Request / Check Sheet เวอร์ชัน React + TypeScript + Tailwind แบบแยก Component สะอาด ช่วยออกแบบโครงสร้างโฟลเดอร์และตรวจ Code Quality ให้หน่อย",
          tasks: [
            { id: "w12_1", cat: "boss", skill: "react", xp: 120, text: "สร้างระบบติดตามงาน (Dashboard + Check Sheet) เวอร์ชัน React + TypeScript + Tailwind โครงสร้างสะอาดแยก Component ชัด" },
            { id: "w12_2", cat: "handson", skill: "react", xp: 50, text: "ปิด AI แล้วเพิ่มฟีเจอร์ใหม่ 1 อย่างด้วยมือตัวเอง (เช่น ตัวกรองสถานะ + ช่องค้นหา)" },
            { id: "w12_3", cat: "english", skill: "en", xp: 60, text: "พูดสรุปโครงสร้างโปรเจค React + TypeScript เป็นภาษาอังกฤษ 2 นาที" }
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
          prompt: "ช่วยสอน Relational Database (PK, FK, 1-to-Many) และ SQL (SELECT, INSERT, UPDATE, DELETE, JOIN) พร้อมให้โจทย์ออกแบบตารางระบบแจ้งปัญหา/ติดตามงาน",
          tasks: [
            { id: "w13_1", cat: "coding", skill: "react", xp: 40, text: "เรียน SQL พื้นฐาน (SELECT, WHERE, INSERT, UPDATE, DELETE, JOIN) จากแหล่งภาษาไทยด้านล่าง แล้วฝึกโจทย์ต่อใน SQLBolt" },
            { id: "w13_2", cat: "handson", skill: "react", xp: 45, text: "ออกแบบ Database Schema ระบบแจ้งปัญหา/ติดตามงาน (users, items, tickets, check_logs)" },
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
            { id: "w14_2", cat: "handson", skill: "react", xp: 50, text: "ตั้ง Row-Level Security (RLS) แยกสิทธิ์ User ทั่วไป vs Admin จริง" },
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
            { id: "w16_1", cat: "boss", skill: "react", xp: 130, text: "อัปเกรดระบบติดตามงานเชื่อม PostgreSQL มี Login แยกสิทธิ์ บันทึก/แก้/ลบข้อมูลจริง" },
            { id: "w16_2", cat: "coding", skill: "react", xp: 40, text: "ตรวจ Security: ไม่มี secret key หลุดฝั่ง Frontend และ RLS/Rules แน่นหนา" },
            { id: "w16_3", cat: "english", skill: "en", xp: 60, text: "อัดคลิปอธิบาย Architecture (Frontend ↔ API ↔ DB) เป็นภาษาอังกฤษ 2 นาที" }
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
          prompt: "ช่วยสอนวิธีเรียก Gemini API จากฝั่ง Backend อย่างปลอดภัย และบังคับ Structured JSON Output เพื่อทำฟีเจอร์สรุปรายงานปัญหาอัตโนมัติ",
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
          prompt: "ช่วยอธิบายหลักการ RAG (Chunking, Embedding, Retrieval) แบบเข้าใจง่าย และไกด์การสร้างหน้าแชทถาม-ตอบจากไฟล์คู่มือ/SOP ในงานของฉัน โดยอ้างอิงแหล่งที่มา",
          tasks: [
            { id: "w18_1", cat: "coding", skill: "ai", xp: 45, text: "เข้าใจแนวคิด RAG (Chunking, Embedding, Search) เพื่อลดอาการ AI ตอบมั่ว" },
            { id: "w18_2", cat: "handson", skill: "ai", xp: 55, text: "สร้างหน้าแชทถาม-ตอบจากคู่มือ SOP/มาตรฐานงานจำลอง" },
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
          title: "BOSS เดือนที่ 5: Flagship AI-Powered Web App",
          boss: true,
          prompt: "ช่วยตรวจ Flagship Project ของฉันให้พร้อมโชว์สมัครงาน (Architecture, README อังกฤษ, Impact Metrics, Live Demo Checklist)",
          tasks: [
            { id: "w20_1", cat: "boss", skill: "ai", xp: 150, text: "รวมทุกอย่างเป็น Flagship Project: TS + React + SQL + Auth + AI + Test + Live URL" },
            { id: "w20_2", cat: "handson", skill: "ai", xp: 45, text: "สรุป Impact Metrics (ลดเวลาทำงาน/ลดข้อผิดพลาดได้กี่ %) ใส่หน้าเว็บและ README" },
            { id: "w20_3", cat: "english", skill: "en", xp: 65, text: "เขียน README ภาษาอังกฤษระดับมืออาชีพ (Problem, Architecture, Tech Stack, Demo)" }
          ]
        }
      ]
    },
    {
      month: 6,
      title: "เดือนที่ 6: Portfolio, Resume, Mock Interview & เปิดเกมสมัครงาน Remote",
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
          prompt: "ช่วยแปลงประสบการณ์งานเดิมของฉัน + โปรเจค Full-Stack/AI ของฉันให้เป็น Resume 1 หน้าภาษาอังกฤษแบบ ATS-friendly และร่าง Headline/About สำหรับ LinkedIn",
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
          title: "FINAL BOSS เดือนที่ 6: เปิดเกมสมัครงาน Remote แรก (เป้า 35K–55K)",
          boss: true,
          prompt: "ช่วยวางแผนกลยุทธ์การสมัครงาน Remote 20-30 บริษัท (วิธีคัดบริษัท, จดหมายแนะนำตัวสั้นๆ, วิธีติดตามผล และวิธีปรับปรุงหลังการสัมภาษณ์แต่ละรอบ)",
          tasks: [
            { id: "w24_1", cat: "boss", skill: "ai", xp: 150, text: "คัดรายชื่อ 20–30 บริษัท Tech Remote (ไทย/ต่างชาติ) และเริ่มส่งใบสมัครจริง" },
            { id: "w24_2", cat: "handson", skill: "ai", xp: 50, text: "สร้างตารางติดตามใบสมัครและจดทุกคำถามสัมภาษณ์เพื่ออัปเกรดตัวเองทุกสัปดาห์" },
            { id: "w24_3", cat: "english", skill: "en", xp: 70, text: "ประเมินผลครบ 6 เดือน ฉลองความก้าวหน้า และตั้งเป้าเฟสถัดไปสู่ 100K+" }
          ]
        }
      ]
    }
  ];


  // Thai-first sources per month (each link checked 2026-12-09) + a Thai YouTube search per week.
  const KONG = { name: "KongRuksiam (YouTube)", url: "https://www.youtube.com/playlist?list=PLltVQYLz1BMDLxLEWmPuTUGLpG1g_yCEK", note: "คลิปสอนภาษาไทยฟรีกว่า 60 ชั่วโมง ไล่ตั้งแต่ HTML, CSS, JavaScript จนถึง React" };
  const THAI_LEARN = {
    1: [KONG],
    2: [KONG, { name: "web.dev Learn JavaScript", url: "https://web.dev/learn/javascript/welcome?hl=th", note: "บทเรียน JavaScript ของ Google ฉบับแปลไทย (แปลด้วย AI)" }],
    3: [KONG],
    4: [
      { name: "DataCamp SQL เบื้องต้น", url: "https://www.datacamp.com/th/courses/introduction-to-sql", note: "คอร์ส SQL หน้าภาษาไทย มีแบบฝึกหัดในเว็บ ต้องสมัครบัญชีก่อน" },
      { name: "KongRuksiam Tutorial", url: "https://www.youtube.com/@KongRuksiamTutorial", note: "ช่องภาษาไทย มีชุดสอน FastAPI สำหรับทำ API" }
    ],
    5: [
      { name: "Gemini API Docs (ไทย)", url: "https://ai.google.dev/gemini-api/docs/quickstart?hl=th", note: "คู่มือทางการฉบับภาษาไทย เริ่มเรียก API, JSON Output และ Function Calling" },
      { name: "Microsoft Learn: แนะนำ Git", url: "https://learn.microsoft.com/th-th/training/modules/intro-to-git/", note: "บทเรียน Git ภาษาไทย มีแบบฝึกหัดลองใช้จริง" },
      { name: "AI Agents for Beginners (ไทย)", url: "https://microsoft.github.io/ai-agents-for-beginners/translations/th/", note: "หลักสูตร AI ของ Microsoft ฉบับแปลไทย อ่านต่อหลังทำ RAG ได้" }
    ],
    6: []
  };
  const THAI_Q = [
    "สอน HTML พื้นฐาน", "สอน CSS Flexbox Grid", "สอน Tailwind CSS", "สอนทำเว็บ Portfolio GitHub Pages",
    "สอน JavaScript พื้นฐาน", "สอน JavaScript DOM Array", "สอน JavaScript async await fetch", "สอน JavaScript localStorage โปรเจค",
    "สอน React พื้นฐาน", "สอน React useEffect React Router", "สอน TypeScript พื้นฐาน", "สอน React TypeScript โปรเจค",
    "สอน SQL พื้นฐาน", "สอน Supabase", "สอน FastAPI สร้าง REST API", "สอนทำเว็บ Full Stack",
    "สอนใช้ Gemini API", "สอน RAG AI", "สอน Git GitHub", "สอนทำ AI Chatbot เว็บ",
    "ทำ Portfolio โปรแกรมเมอร์", "เขียน Resume สายไอที", "สัมภาษณ์งาน โปรแกรมเมอร์", "หางาน Remote Developer"
  ];
  if (THAI_Q.length !== 24) console.error("THAI_Q needs one query per week");

  const ALL_WEEKS = MONTHS.flatMap((m) => m.weeks.map((w) => ({ ...w, month: m.month, monthGoal: m.goal })));
  const ALL_TASKS = ALL_WEEKS.flatMap((w) => w.tasks);
  // Career path to 100K in 3 phases. Ticks live in completedTasks under these ids (never rename them).
  const CAREER = [
    {
      phase: 1,
      title: "ปลดล็อกฐานแรก",
      pay: "35–45K",
      when: "6 ถึง 12 เดือน",
      goal: "ย้ายไปงานที่ฐานเงินเดือนสูงกว่า พร้อมผลงานจริง 1 ชิ้นที่เอาไปโชว์ได้ รายได้เฟสนี้มาจากการย้ายงาน ไม่ใช่จากการรอขึ้นเงินเดือน",
      tip: "มีวันละชั่วโมง ทำโปรเจคเดียวให้ใช้งานได้จริงดีกว่าทำหลายชิ้นครึ่งๆ กลางๆ",
      items: [
        { id: "p1_1", text: "เริ่มจดผลงานในงานปัจจุบันเป็นตัวเลขตั้งแต่วันนี้ ทุกโปรเจค (ลดเวลาได้กี่ %, ลดของเสียกี่ชิ้น, ประหยัดเงินเท่าไร) ในสมุดด้านล่าง" },
        { id: "p1_2", text: "ฝึกพูดอังกฤษทุกวันวันละ 10 ถึง 15 นาที จนแนะนำตัวและเล่าโปรเจคของตัวเองเป็นภาษาอังกฤษได้ 2 นาที" },
        { id: "p1_3", text: "ทำแผน 24 สัปดาห์ในเว็บนี้ให้ครบ (หน้า Roadmap)" },
        { id: "p1_4", text: "ทำโปรเจคหลัก 1 ชิ้นที่แก้ปัญหาจากงานของคุณเอง ให้ใช้งานได้จริง: ฐานข้อมูลจริง แจ้งเตือนอัตโนมัติ และ README ภาษาอังกฤษพร้อมภาพหน้าจอ" },
        { id: "p1_5", text: "เรซูเม่ภาษาอังกฤษ, LinkedIn และ GitHub พร้อม ใส่ผลงานเป็นตัวเลขและลิงก์โปรเจคหลัก" },
        { id: "p1_6", text: "เริ่มส่งใบสมัครตั้งแต่เดือนที่ 4 ถึง 5 สัปดาห์ละอย่างน้อย 3 ที่ ไม่ต้องรอให้พร้อมทุกอย่าง" },
        { id: "p1_7", text: "งานเสริม (ไม่บังคับ): รับงานเล็กจากทักษะเดิม เช่น เขียนแบบ ไว้ฝึกคุยกับลูกค้า แต่อย่าให้กินเวลาสร้างผลงาน tech" },
        { id: "p1_8", text: "ได้งานใหม่ เงินเดือน 35–45K" }
      ]
    },
    {
      phase: 2,
      title: "ข้ามเพดานตลาดในพื้นที่",
      pay: "70–80K",
      when: "ปีที่ 2 ถึง 3",
      goal: "เปลี่ยนนายจ้างจากตลาดในพื้นที่ ไปเป็นบริษัทซอฟต์แวร์ บริษัท System Integrator หรือบริษัทต่างประเทศที่รับงาน remote",
      tip: "จุดขายของคุณคือคนที่เข้าใจงานจริงในสายเดิม และเขียนซอฟต์แวร์มาแก้ปัญหานั้นได้",
      items: [
        { id: "p2_1", text: "เลือกตำแหน่งเป้าหมาย 1 สาย: Full-Stack Developer, Automation / Solutions Engineer, Manufacturing IT, IoT หรือ Data Engineer" },
        { id: "p2_2", text: "ผลงานชิ้นที่ 2 และ 3 บน GitHub ตรงกับตำแหน่งเป้าหมาย (ต่อยอดโปรเจคหลัก หรือจากงานที่ทำอยู่)" },
        { id: "p2_3", text: "ภาษาอังกฤษใช้งานได้คล่อง: ตอบคำถามเทคนิคและเขียนเอกสารได้ ไม่ต้องสำเนียงเป๊ะ" },
        { id: "p2_4", text: "สัมภาษณ์งานเป็นภาษาอังกฤษจริงอย่างน้อย 5 ครั้ง แล้วจดคำถามที่ตอบไม่ได้ไว้ฝึกต่อ" },
        { id: "p2_5", text: "ได้งานสาย tech หรือ remote เงินเดือน 70–80K" }
      ]
    },
    {
      phase: 3,
      title: "แตะหลักแสน",
      pay: "100K+",
      when: "ปีที่ 3 ถึง 5",
      goal: "ขึ้นระดับ Senior / Specialist หรือมีรายได้ 2 ทางที่มั่นคง แบบ A: งาน remote เต็มเวลาให้บริษัทต่างประเทศ ระดับ mid ถึง senior ราว $2,500–3,500 ต่อเดือน (85–120K) แบบ B: งาน remote 65–75K บวกงานเสริมเดือนละ 30–40K",
      tip: "งานที่จ่ายเป็นดอลลาร์คือทางที่เร็วที่สุด ถ้าอยากอยู่ที่เดิมโดยไม่ต้องย้ายเมือง",
      items: [
        { id: "p3_1", text: "เลือกแบบ A (remote เต็มเวลา) หรือ B (remote บวกงานเสริม)" },
        { id: "p3_2", text: "รับผิดชอบระบบทั้งก้อนได้เอง และสอนหรือรีวิวงานคนอื่นได้ (ระดับ Senior)" },
        { id: "p3_3", text: "แบบ A: สมัครงานบริษัทต่างประเทศที่จ่ายเป็นดอลลาร์ หรือแบบ B: มีลูกค้างานเสริมประจำ 1 ถึง 2 ราย" },
        { id: "p3_4", text: "รายได้รวมถึง 100K ต่อเดือน" }
      ]
    }
  ];
  const CAREER_ITEMS = CAREER.flatMap((p) => p.items);
  console.assert(!CAREER_ITEMS.some((c) => ALL_TASKS.some((t) => t.id === c.id)), "career id clashes with a task id");

  const CATEGORY = { coding: "Coding", handson: "Hands-on", english: "English", boss: "Boss" };
  const FOCUS_XP = 15;
  const DAY_MS = 86400000;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Dates (local time) ----------
  function dateKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  // The study day ends at 04:00, so a session that runs past midnight still counts for that evening.
  const DAY_START_HOUR = 4;
  function studyNow() {
    return new Date(Date.now() - DAY_START_HOUR * 3600000);
  }
  function getTodayKey() {
    return dateKey(studyNow());
  }
  function parseKey(k) {
    const [y, m, d] = k.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function daysBetween(fromKey, toKey) {
    return Math.round((parseKey(toKey) - parseKey(fromKey)) / DAY_MS);
  }
  function thaiDate(k) {
    return parseKey(k).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
  }

  // ---------- State ----------
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const isDateKey = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(parseKey(v).getTime());

  function defaultState() {
    return {
      completedTasks: {},
      weekNotes: {},
      dailyLogs: {}, // { 'YYYY-MM-DD': { code: true, shadow: true, ... } }
      focusLog: {}, // { 'YYYY-MM-DD': minutes }
      bonusXp: 0,
      startDate: "",
      lastBackup: "",
      theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
      sound: false, // off by default: it is mostly used late at night
      updatedAt: 0, // ms of the last change, used by cloud sync
      reviews: {} // taskId -> { box: 1..5, due: "YYYY-MM-DD" }, spaced review of finished tasks
    };
  }

  // Accepts anything (old saves, hand-edited backups) and returns a well-formed state.
  function normalize(raw) {
    const s = defaultState();
    if (!isObj(raw)) return s;
    // Keep only entries of the right shape, so a hand-edited backup can't turn sums into strings.
    const pick = (obj, ok) => (isObj(obj) ? Object.fromEntries(Object.entries(obj).filter(([k, v]) => ok(v, k))) : {});
    s.completedTasks = pick(raw.completedTasks, (v) => v === true);
    s.weekNotes = pick(raw.weekNotes, (v) => typeof v === "string" && v !== "");
    s.dailyLogs = pick(raw.dailyLogs, (v, k) => isDateKey(k) && isObj(v));
    s.focusLog = pick(raw.focusLog, (v, k) => isDateKey(k) && Number.isFinite(v) && v > 0);
    if (Number.isFinite(raw.bonusXp) && raw.bonusXp >= 0) s.bonusXp = raw.bonusXp;
    if (isDateKey(raw.startDate)) s.startDate = raw.startDate;
    if (isDateKey(raw.lastBackup)) s.lastBackup = raw.lastBackup;
    if (raw.theme === "light" || raw.theme === "dark") s.theme = raw.theme;
    if (typeof raw.sound === "boolean") s.sound = raw.sound;
    if (Number.isFinite(raw.updatedAt) && raw.updatedAt > 0) s.updatedAt = raw.updatedAt;
    s.reviews = pick(raw.reviews, (v) => isObj(v) && Number.isInteger(v.box) && v.box >= 1 && v.box <= 5 && isDateKey(v.due));
    return s;
  }

  function loadState() {
    try {
      return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let selectedWeek = 1;
  let lastRankLevel = 1;
  let renderedDay = getTodayKey();
  let onStateReplaced = () => {}; // set in initControls
  let cloud = null; // Firebase handles once sync is loaded: { auth, authMod, db, fs, user, ref, unsub, first }

  // Every user change goes through here: stamp it, keep it, and send it to the cloud if signed in.
  function saveState() {
    state.updatedAt = Date.now();
    writeLocal();
    schedulePush();
  }

  let saveWarned = false;
  function writeLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveWarned = false;
    } catch (e) {
      // Private mode or a full disk: say it once, not on every keystroke in the notes.
      if (saveWarned) return;
      saveWarned = true;
      showToast("บันทึกลงเครื่องไม่ได้ (โหมดส่วนตัวหรือพื้นที่เต็ม) ดาวน์โหลด Backup เก็บไว้ก่อน");
    }
  }

  // ---------- Sound ----------
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = type === "boss" ? [523.25, 659.25, 783.99, 1046.5] : type === "timer" ? [659.25, 783.99, 1046.5] : [587.33, 880];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const t = now + i * 0.08;
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.04, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    } catch (e) {
      // audio is optional
    }
  }

  const reduceMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  // ---------- Toast ----------
  function showToast(message) {
    const box = $("toast-container");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  // A small 2D reward: "+15" floats up from what you just ticked, with a few squares flying out.
  function pop(target, text, big) {
    if (!target) return;
    const calm = reduceMotion.matches; // reduce motion: the label fades in place, nothing flies
    const r = target.getBoundingClientRect();
    const fx = document.createElement("div");
    fx.className = "pop" + (big ? " pop-big" : "") + (calm ? " pop-calm" : "");
    fx.style.left = `${r.left + r.width / 2}px`;
    fx.style.top = `${r.top + r.height / 2}px`;
    fx.setAttribute("aria-hidden", "true");
    const n = calm ? 0 : big ? 10 : 6;
    let html = `<span class="pop-text keep-motion">${esc(text)}</span>`;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const d = big ? 56 : 32;
      html += `<i style="--x:${Math.round(Math.cos(a) * d)}px;--y:${Math.round(Math.sin(a) * d)}px"></i>`;
    }
    fx.innerHTML = html;
    document.body.appendChild(fx);
    setTimeout(() => fx.remove(), calm ? 1200 : 900);
  }

  // ---------- Calculations ----------
  const weekDone = (w) => w.tasks.filter((t) => state.completedTasks[t.id]).length;
  const isWeekDone = (w) => weekDone(w) === w.tasks.length;
  const habitsDone = (log) => DAILY_HABITS.filter((h) => log && log[h.id]).length;

  // First week with something left; null once all 24 are done.
  function currentWeek() {
    const w = ALL_WEEKS.find((x) => !isWeekDone(x));
    return w ? w.week : null;
  }

  // The week the calendar says you should be on, from the plan's start date.
  function scheduledWeek() {
    if (!state.startDate) return null;
    const days = daysBetween(state.startDate, getTodayKey());
    if (days < 0) return 0;
    return Math.min(24, Math.floor(days / 7) + 1);
  }

  function calculateStreak() {
    const active = new Set(Object.keys(state.dailyLogs).filter((k) => habitsDone(state.dailyLogs[k]) > 0));
    const cursor = studyNow();
    if (!active.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (active.has(dateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function computeMetrics() {
    const skills = { js: { done: 0, total: 0 }, react: { done: 0, total: 0 }, ai: { done: 0, total: 0 }, en: { done: 0, total: 0 } };
    let taskXp = 0;
    let doneCount = 0;
    ALL_TASKS.forEach((t) => {
      skills[t.skill].total += 1;
      if (state.completedTasks[t.id]) {
        taskXp += t.xp;
        doneCount += 1;
        skills[t.skill].done += 1;
      }
    });
    let dailyXp = 0;
    Object.values(state.dailyLogs).forEach((log) => {
      DAILY_HABITS.forEach((h) => {
        if (log && log[h.id]) dailyXp += h.xp;
      });
    });
    const totalXp = taskXp + dailyXp + (state.bonusXp || 0);
    let i = 0;
    while (i + 1 < RANKS.length && totalXp >= RANKS[i + 1].minXp) i += 1;
    return {
      totalXp,
      doneCount,
      overallPct: Math.round((doneCount / ALL_TASKS.length) * 100),
      bossDone: ALL_WEEKS.filter((w) => w.boss && isWeekDone(w)).length,
      streak: calculateStreak(),
      rank: RANKS[i],
      nextRank: RANKS[i + 1] || null,
      skills
    };
  }

  // ---------- Rendering ----------
  function renderHUD() {
    const m = computeMetrics();
    if (m.rank.level > lastRankLevel) {
      showToast(`เลื่อนระดับ! Lv.${m.rank.level} ${m.rank.title}`);
      playTone("boss");
    }
    lastRankLevel = m.rank.level;

    $("rank-badge").textContent = `Lv.${m.rank.level} ${m.rank.title}`;
    $("xp-total").textContent = m.totalXp;
    let pct = 1;
    if (m.nextRank) {
      pct = (m.totalXp - m.rank.minXp) / (m.nextRank.minXp - m.rank.minXp);
      $("xp-text").textContent = `อีก ${m.nextRank.minXp - m.totalXp} XP ถึง Lv.${m.nextRank.level} (${m.nextRank.minXp} XP)`;
    } else {
      $("xp-text").textContent = "ระดับสูงสุดแล้ว";
    }
    $("xp-bar-fill").style.transform = `scaleX(${Math.min(1, pct)})`;

    $("stat-streak").textContent = m.streak;
    $("streak-card").classList.toggle("lit", m.streak > 0);
    $("overall-pct").textContent = `เรียนไปแล้ว ${m.overallPct}%`;
    $("stat-done").textContent = m.doneCount;
    $("stat-bosses").textContent = `บอส ${m.bossDone}/6`;
    const cw = ALL_WEEKS.find((w) => w.week === currentWeek());
    // Signature: the yellow marker sits only on what you are doing now.
    $("hero-week").innerHTML = `<span class="hl">${esc(cw ? `สัปดาห์ที่ ${cw.week}: ${cw.title.replace(/^(FINAL )?BOSS เดือนที่ \d+:\s*/, "บอส: ")}` : "จบแผน 24 สัปดาห์แล้ว")}</span>`;

    ["js", "react", "ai", "en"].forEach((key) => {
      const s = m.skills[key];
      $(`skill-bar-${key}`).style.transform = `scaleX(${s.total ? s.done / s.total : 0})`;
      $(`skill-pct-${key}`).textContent = `${s.done}/${s.total}`;
    });

    renderSchedule();
    renderBackupNote();
  }

  function renderSchedule() {
    const el = $("schedule-text");
    const sched = scheduledWeek();
    const cur = currentWeek();
    if (sched === null) {
      el.innerHTML = '<button type="button" class="link-btn" data-set-start>ใส่วันเริ่มแผน</button> แล้วจะรู้ว่าเร็วหรือช้ากว่าแผนกี่สัปดาห์';
    } else if (sched === 0) {
      el.textContent = `แผนจะเริ่ม ${thaiDate(state.startDate)}`;
    } else if (cur === null) {
      el.textContent = "ครบทั้ง 24 สัปดาห์แล้ว";
    } else if (cur < sched) {
      el.textContent = `ตามปฏิทินควรอยู่สัปดาห์ที่ ${sched}, ช้ากว่าแผน ${sched - cur} สัปดาห์`;
    } else if (cur > sched) {
      el.textContent = `ตามปฏิทินอยู่สัปดาห์ที่ ${sched}, เร็วกว่าแผน ${cur - sched} สัปดาห์`;
    } else {
      el.textContent = `ตรงตามแผน สัปดาห์ที่ ${sched}`;
    }
    el.dataset.state = sched && cur && cur < sched ? "behind" : "";
  }

  const hasProgress = (s) => Object.keys(s.completedTasks).length > 0 || Object.keys(s.dailyLogs).length > 0;

  function renderBackupNote() {
    const el = $("backup-note");
    const user = cloud && cloud.user;
    if (user) {
      el.textContent = `ซิงก์กับบัญชี ${user.email || "Google"} แล้ว ข้อมูลตามไปทุกเครื่องที่เข้าสู่ระบบ`;
      el.dataset.state = "";
      return;
    }
    if (!state.lastBackup) {
      el.textContent = hasProgress(state) ? "ข้อมูลอยู่ในเบราว์เซอร์นี้เท่านั้น และยังไม่เคยดาวน์โหลด Backup" : "ข้อมูลอยู่ในเบราว์เซอร์นี้เท่านั้น";
      el.dataset.state = hasProgress(state) ? "stale" : "";
      return;
    }
    const days = daysBetween(state.lastBackup, getTodayKey());
    el.textContent = `Backup ล่าสุด ${thaiDate(state.lastBackup)}${days > 0 ? ` (${days} วันก่อน)` : ""}`;
    el.dataset.state = days >= 7 ? "stale" : "";
  }

  function renderPath() {
    const path = $("path");
    const cur = currentWeek();
    const sched = scheduledWeek();
    path.innerHTML = "";
    // The week view shows one month; the Roadmap view is the full 6-month map.
    const mo0 = MONTHS.find((m) => m.weeks.some((w) => w.week === selectedWeek));
    $("strip-title").textContent = `เดือน ${mo0.month}: ${mo0.title.replace(/^เดือนที่ \d+:\s*/, "")}`;
    [mo0].forEach((mo) => {
      const group = document.createElement("div");
      group.className = "month";
      const row = document.createElement("div");
      row.className = "month-weeks";
      let monthDone = 0;
      let monthTotal = 0;
      mo.weeks.forEach((w) => {
        const done = weekDone(w);
        monthDone += done;
        monthTotal += w.tasks.length;
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "tile" + (done === w.tasks.length ? " done" : "") + (w.boss ? " boss" : "") + (w.week === cur ? " now" : "") + (w.week === sched ? " sched" : "");
        tile.dataset.week = w.week;
        tile.style.setProperty("--p", done / w.tasks.length);
        tile.setAttribute("aria-pressed", String(w.week === selectedWeek));
        tile.tabIndex = w.week === selectedWeek ? 0 : -1;
        const notes = [`${done}/${w.tasks.length} ภารกิจ`];
        if (w.boss) notes.push("สัปดาห์บอส");
        if (w.week === cur) notes.push("สัปดาห์ปัจจุบัน");
        if (w.week === sched) notes.push("ตามปฏิทิน");
        tile.setAttribute("aria-label", `สัปดาห์ที่ ${w.week} ${w.title}, ${notes.join(", ")}`);
        tile.title = `สัปดาห์ที่ ${w.week}: ${w.title}`;
        const num = document.createElement("span");
        num.className = "tile-num";
        num.textContent = w.week;
        tile.appendChild(num);
        const name = document.createElement("span");
        name.className = "tile-title";
        name.textContent = w.title.replace(/^(FINAL )?BOSS เดือนที่ \d+:\s*/, "");
        tile.appendChild(name);
        if (w.boss) {
          const tag = document.createElement("span");
          tag.className = "tile-boss";
          tag.textContent = "บอส";
          tile.appendChild(tag);
        }
        row.appendChild(tile);
      });
      const label = document.createElement("p");
      label.className = "month-label";
      label.innerHTML = `เดือนนี้เสร็จแล้ว <span class="measured">${monthDone}/${monthTotal}</span> ภารกิจ`;
      group.append(row, label);
      path.appendChild(group);
    });
  }

  function renderWeek() {
    const w = ALL_WEEKS.find((x) => x.week === selectedWeek);
    const done = weekDone(w);
    const panel = $("week-panel");
    const oldInput = panel.querySelector(".tutor-input");
    if (oldInput && panel.dataset.week) drafts[panel.dataset.week] = oldInput.value; // a tick re-renders the panel
    panel.dataset.week = w.week;
    panel.innerHTML = `
      <div class="week-top">
        <p class="label">สัปดาห์ที่ ${w.week} จาก 24, เดือนที่ ${w.month}${w.boss ? ", สัปดาห์บอส" : ""}</p>
        <div class="week-nav">
          <button type="button" class="btn" data-step="-1"${w.week === 1 ? " disabled" : ""}>สัปดาห์ก่อน</button>
          <button type="button" class="btn" data-step="1"${w.week === 24 ? " disabled" : ""}>สัปดาห์ถัดไป</button>
        </div>
      </div>
      <h2 id="week-title" tabindex="-1">${esc(w.title)}</h2>
      <p class="goal">เป้าหมายเดือนนี้: ${esc(w.monthGoal)}</p>
      <p class="week-count"><span class="measured">${done}/${w.tasks.length}</span> ภารกิจเสร็จแล้ว</p>
      <ul class="tasks"></ul>
      <div class="learn">
        <h3>เรียนภาษาไทย</h3>
        <ul class="res-list">
          ${THAI_LEARN[w.month].map((r) => `<li><a href="${r.url}" target="_blank" rel="noopener">${esc(r.name)}</a><span>${esc(r.note)}</span></li>`).join("")}
          <li><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(THAI_Q[w.week - 1])}" target="_blank" rel="noopener">คลิปไทยเรื่องนี้</a><span>ค้น YouTube ว่า "${esc(THAI_Q[w.week - 1])}" แล้วเลือกคลิปที่ยอดวิวสูงและอัปเดตไม่เกิน 2 ปี</span></li>
        </ul>
      </div>
      <div class="tutor">
        <div class="prompt-head">
          <h3>AI Tutor ของสัปดาห์นี้</h3>
          <button type="button" class="link-btn copy-prompt-btn">คัดลอก prompt ไปใช้ที่อื่น</button>
        </div>
        <div class="tutor-chips">
          <button type="button" class="chip-btn" data-ask="teach">สอนหัวข้อนี้</button>
          <button type="button" class="chip-btn" data-ask="quiz">ทดสอบฉัน 5 ข้อ</button>
          <button type="button" class="chip-btn" data-ask="review">ตรวจโค้ดของฉัน</button>
          ${w.boss ? '<button type="button" class="chip-btn" data-ask="project">วางแผนโปรเจคบอส</button>' : ""}
        </div>
        <div class="tutor-log" aria-live="polite"></div>
        <form class="tutor-form">
          <textarea class="tutor-input" rows="2" maxlength="4000" placeholder="ถามอะไรก็ได้เกี่ยวกับสัปดาห์นี้ หรือวางโค้ดให้ตรวจ" aria-label="ข้อความถึง AI Tutor"></textarea>
          <button type="submit" class="btn btn-primary">ส่ง</button>
        </form>
      </div>
      <label class="note">
        <span class="label">บันทึกของสัปดาห์นี้ <span class="note-status" aria-live="polite"></span></span>
        <textarea class="note-input" rows="3" placeholder="สิ่งที่ได้เรียนรู้ หรือลิงก์ GitHub repo ของสัปดาห์นี้"></textarea>
      </label>`;

    const ul = panel.querySelector(".tasks");
    w.tasks.forEach((t) => {
      const isDone = Boolean(state.completedTasks[t.id]);
      const li = document.createElement("li");
      li.className = "task" + (isDone ? " done" : "");
      li.innerHTML = `
        <input type="checkbox" id="chk-${t.id}"${isDone ? " checked" : ""} />
        <label for="chk-${t.id}">
          <span class="task-text">${esc(t.text)}</span>
          <span class="task-meta">${CATEGORY[t.cat]} <span class="measured">+${t.xp}</span></span>
        </label>`;
      li.querySelector("input").addEventListener("change", (e) => toggleTask(w, t, e.target.checked));
      ul.appendChild(li);
    });

    panel.querySelectorAll("[data-step]").forEach((b) => {
      b.addEventListener("click", () => selectWeek(selectedWeek + Number(b.dataset.step)));
    });
    panel.querySelector(".copy-prompt-btn").addEventListener("click", () => copyText(w.prompt));
    bindTutor(panel, w);
    const note = panel.querySelector(".note-input");
    note.value = state.weekNotes[w.week] || "";
    const status = panel.querySelector(".note-status");
    let statusTimer = null;
    note.addEventListener("input", () => {
      if (note.value) state.weekNotes[w.week] = note.value;
      else delete state.weekNotes[w.week];
      saveState();
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => (status.textContent = "บันทึกแล้ว"), 600);
      status.textContent = "";
    });
  }

  function toggleTask(w, t, checked) {
    const wasDone = isWeekDone(w);
    if (checked) {
      state.completedTasks[t.id] = true;
      if (!state.reviews[t.id]) state.reviews[t.id] = { box: 1, due: addDays(getTodayKey(), 1) };
    } else delete state.completedTasks[t.id];
    saveState();
    renderReview();

    if (checked) {
      if (!wasDone && isWeekDone(w)) {
        playTone("boss");
        showToast(w.boss ? `ปราบบอสเดือนที่ ${w.month} สำเร็จ` : `เคลียร์สัปดาห์ที่ ${w.week} ครบแล้ว`);
      } else {
        playTone("check");
      }
    }
    renderHUD();
    renderPath();
    renderWeek();
    renderRoadmap();
    const again = $(`chk-${t.id}`);
    if (again) again.focus({ preventScroll: true });
    if (checked) {
      pop(again, `+${t.xp} XP`);
      if (!wasDone && isWeekDone(w)) pop($("week-title"), w.boss ? "ปราบบอสแล้ว" : "สัปดาห์นี้ครบ", true);
    }
  }

  function copyText(text) {
    const ok = () => showToast("คัดลอก Prompt แล้ว วางในแชต AI ได้เลย");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, () => fallbackCopy(text, ok));
    } else {
      fallbackCopy(text, ok);
    }
  }

  function fallbackCopy(text, ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.className = "visually-hidden";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (!document.execCommand("copy")) throw new Error("copy refused");
      ok();
    } catch (e) {
      showToast("คัดลอกอัตโนมัติไม่ได้ เลือกข้อความแล้วกดคัดลอกเองนะครับ");
    }
    ta.remove();
  }

  function renderDailyHabits() {
    const box = $("daily-habits-grid");
    const todayKey = getTodayKey();
    const log = state.dailyLogs[todayKey] || {};
    $("today-date-label").textContent = thaiDate(todayKey);
    const n = habitsDone(log);
    $("today-count").textContent = `${n}/${DAILY_HABITS.length}`;
    $("today-bar").style.transform = `scaleX(${n / DAILY_HABITS.length})`;
    box.closest(".today").classList.toggle("all-done", n === DAILY_HABITS.length);
    box.innerHTML = "";
    DAILY_HABITS.forEach((h) => {
      const done = Boolean(log[h.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.habit = h.id;
      btn.className = "habit" + (done ? " done" : "");
      btn.setAttribute("aria-pressed", String(done));
      btn.innerHTML = `<span class="box" aria-hidden="true"></span><span class="habit-label">${esc(h.label)}</span><span class="measured">+${h.xp}</span>`;
      box.appendChild(btn);
    });
  }

  function toggleHabit(id) {
    if (checkDayChange()) return; // the page was opened yesterday: redraw for today first
    const key = getTodayKey();
    const log = state.dailyLogs[key] || (state.dailyLogs[key] = {});
    log[id] = !log[id];
    if (!log[id]) delete log[id];
    if (!Object.keys(log).length) delete state.dailyLogs[key];
    saveState();
    renderDailyHabits();
    renderHeatmap();
    renderHUD();
    const again = document.querySelector(`[data-habit="${id}"]`);
    if (again) again.focus();
    if (state.dailyLogs[key] && state.dailyLogs[key][id]) {
      const h = DAILY_HABITS.find((x) => x.id === id);
      const all = habitsDone(state.dailyLogs[key]) === DAILY_HABITS.length;
      pop(again && again.querySelector(".box"), all ? "ครบวันนี้" : `+${h.xp} XP`, all);
      if (habitsDone(state.dailyLogs[key]) === DAILY_HABITS.length) {
        showToast("ครบภารกิจประจำวันแล้ว");
        playTone("boss");
      } else {
        playTone("check");
      }
    }
  }

  // 12 weeks of daily habits, Monday rows on top, today last.
  function renderHeatmap() {
    const el = $("heatmap");
    const todayKey = getTodayKey();
    const today = parseKey(todayKey);
    const start = new Date(today);
    start.setDate(today.getDate() - ((today.getDay() + 6) % 7) - 77);
    let active = 0;
    let focusMins = 0;
    el.innerHTML = "";
    for (let i = 0; i < 84; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const k = dateKey(d);
      const n = habitsDone(state.dailyLogs[k]);
      const mins = state.focusLog[k] || 0;
      const c = document.createElement("span");
      c.className = "day" + (k === todayKey ? " today" : "") + (d > today ? " future" : "");
      c.dataset.level = n;
      c.title = `${thaiDate(k)}: ${n}/${DAILY_HABITS.length} ภารกิจ${mins ? `, โฟกัส ${mins} นาที` : ""}`;
      el.appendChild(c);
      if (n && d <= today) active += 1;
      if (d <= today) focusMins += mins;
    }
    el.setAttribute("aria-label", `12 สัปดาห์ล่าสุด ทำภารกิจประจำวัน ${active} วัน`);
    $("heatmap-caption").textContent = active
      ? `${active} วันที่ลงมือทำ, โฟกัสรวม ${focusMins} นาที`
      : "ยังไม่มีประวัติ ติ๊กเช็กลิสต์ในหน้าวันนี้แล้วช่องของวันนี้จะเติมสี";
  }

  function selectWeek(n) {
    selectedWeek = Math.min(24, Math.max(1, n));
    history.replaceState(null, "", `#week-${selectedWeek}`);
    renderPath();
    renderWeek();
  }

  function weekFromHash() {
    const m = /^#week-(\d+)$/.exec(location.hash);
    const n = m ? Number(m[1]) : 0;
    return n >= 1 && n <= 24 ? n : null;
  }


  // ---------- Roadmap (6 months on one rail) ----------
  const AVATAR_SVG = `<svg class="avatar" viewBox="0 0 12 16" aria-hidden="true"><rect x="3" y="0" width="6" height="6" rx="1"/><rect x="2" y="7" width="8" height="5" rx="1"/><rect x="3" y="12" width="2" height="4"/><rect x="7" y="12" width="2" height="4"/></svg>`;

  function renderRoadmap() {
    const list = $("roadmap-list");
    if (!list) return;
    const cur = currentWeek();
    const curMonth = cur ? ALL_WEEKS.find((w) => w.week === cur).month : 7;
    list.innerHTML = "";
    MONTHS.forEach((mo) => {
      const total = mo.weeks.reduce((a, w) => a + w.tasks.length, 0);
      const done = mo.weeks.reduce((a, w) => a + weekDone(w), 0);
      const st = mo.month < curMonth ? "done" : mo.month === curMonth ? "now" : "next";
      const li = document.createElement("li");
      li.className = `rm-month rm-${st}`;
      li.innerHTML = `
        <span class="rm-node" aria-hidden="true">${st === "now" ? AVATAR_SVG : ""}</span>
        <div class="rm-body">
          <p class="label">เดือน ${mo.month} · ${done}/${total} ภารกิจ${st === "now" ? " · คุณอยู่ตรงนี้" : ""}</p>
          <h3>${esc(mo.title.replace(/^เดือนที่ \d+:\s*/, ""))}</h3>
          <p class="goal">${esc(mo.goal)}</p>
          <ul class="rm-weeks"></ul>
        </div>`;
      const ul = li.querySelector(".rm-weeks");
      mo.weeks.forEach((w) => {
        const d = weekDone(w);
        const item = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "rm-week" + (d === w.tasks.length ? " done" : "") + (w.week === cur ? " now" : "");
        b.innerHTML = `<span class="rm-wk">${w.week}</span><span class="rm-title">${esc(w.title.replace(/^(FINAL )?BOSS เดือนที่ \d+:\s*/, ""))}</span>${w.boss ? '<span class="rm-boss">บอส</span>' : ""}<span class="measured">${d}/${w.tasks.length}</span>`;
        b.setAttribute("aria-label", `เปิดสัปดาห์ที่ ${w.week} ${w.title}, ${d}/${w.tasks.length} ภารกิจ`);
        b.addEventListener("click", () => {
          selectWeek(w.week);
          showView("week");
        });
        item.appendChild(b);
        ul.appendChild(item);
      });
      list.appendChild(li);
    });
    renderJourney(curMonth);
    const goal = document.createElement("li");
    goal.className = "rm-month rm-goal" + (curMonth > 6 ? " rm-done" : "");
    goal.innerHTML = `<span class="rm-node" aria-hidden="true"></span><div class="rm-body"><p class="label">ปลายทาง</p><h3>งาน Remote Full-Stack / AI Engineer</h3></div>`;
    list.appendChild(goal);
  }

  // Today's hero: six segments, one per month, the figure stands on the month you're in.
  function renderJourney(curMonth) {
    const bar = $("journey-bar");
    bar.innerHTML = MONTHS.map((mo) => {
      const total = mo.weeks.reduce((a, w) => a + w.tasks.length, 0);
      const done = mo.weeks.reduce((a, w) => a + weekDone(w), 0);
      return `<span class="seg${mo.month === curMonth ? " seg-now" : ""}" style="--p:${done / total}" title="เดือน ${mo.month}: ${done}/${total}">${mo.month === curMonth ? AVATAR_SVG : ""}<i>เดือน ${mo.month}</i></span>`;
    }).join("");
  }

  // ---------- Career path (3 phases to 100K) ----------
  const careerDone = (p) => p.items.filter((c) => state.completedTasks[c.id]).length;
  function renderCareer() {
    const list = $("career-list");
    if (!list) return;
    const nowIdx = CAREER.findIndex((p) => careerDone(p) < p.items.length);
    $("career-steps").innerHTML = ['<li><span class="label">ตอนนี้</span><strong>20K</strong></li>']
      .concat(CAREER.map((p, i) => `<li class="${i < nowIdx || nowIdx < 0 ? "done" : i === nowIdx ? "now" : ""}"><span class="label">เฟส ${p.phase} · ${esc(p.when)}</span><strong>${esc(p.pay)}</strong></li>`))
      .join("");
    list.innerHTML = "";
    CAREER.forEach((p, i) => {
      const st = i < nowIdx || nowIdx < 0 ? "done" : i === nowIdx ? "now" : "next";
      const li = document.createElement("li");
      li.className = `rm-month rm-${st}`;
      li.innerHTML = `
        <span class="rm-node" aria-hidden="true">${st === "now" ? AVATAR_SVG : ""}</span>
        <div class="rm-body">
          <p class="label">เฟส ${p.phase} · ${esc(p.when)} · ${careerDone(p)}/${p.items.length}${st === "now" ? " · คุณอยู่ตรงนี้" : ""}</p>
          <h3>${esc(p.title)} <span class="pay">${esc(p.pay)}</span></h3>
          <p class="goal">${esc(p.goal)}</p>
          <p class="goal tip">${esc(p.tip)}</p>
          <ul class="tasks"></ul>
        </div>`;
      const ul = li.querySelector(".tasks");
      p.items.forEach((c) => {
        const isDone = Boolean(state.completedTasks[c.id]);
        const item = document.createElement("li");
        item.className = "task" + (isDone ? " done" : "");
        item.innerHTML = `<input type="checkbox" id="chk-${c.id}"${isDone ? " checked" : ""} /><label for="chk-${c.id}"><span class="task-text">${esc(c.text)}</span></label>`;
        item.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) state.completedTasks[c.id] = true;
          else delete state.completedTasks[c.id];
          saveState();
          if (e.target.checked) playTone(careerDone(p) === p.items.length ? "boss" : "check");
          renderCareer();
          const again = $(`chk-${c.id}`);
          if (again) again.focus({ preventScroll: true });
        });
        ul.appendChild(item);
      });
      list.appendChild(li);
    });
    const wins = $("wins-input");
    if (document.activeElement !== wins) wins.value = state.weekNotes.wins || "";
  }
  function initCareer() {
    const wins = $("wins-input");
    const status = $("wins-status");
    let t = null;
    wins.addEventListener("input", () => {
      if (wins.value) state.weekNotes.wins = wins.value; // weekNotes already syncs and backs up any string key
      else delete state.weekNotes.wins;
      saveState();
      clearTimeout(t);
      status.textContent = "";
      t = setTimeout(() => (status.textContent = "บันทึกแล้ว"), 600);
    });
  }

  function renderAll() {
    renderHUD();
    renderPath();
    renderWeek();
    renderDailyHabits();
    renderHeatmap();
    renderRoadmap();
    renderReview();
    renderCareer();
  }

  // Returns true (and redraws) if the date rolled over since the last draw.
  function checkDayChange() {
    const k = getTodayKey();
    if (k === renderedDay) return false;
    renderedDay = k;
    renderAll();
    return true;
  }

  // ---------- Focus timer ----------
  // Counts down to a fixed end time (saved to localStorage), so a throttled
  // background tab, a locked phone or a reload doesn't make it drift or vanish.
  const TIMER_KEY = "roadmap_100k_timer_v1";
  let timerDuration = 35 * 60;
  let timerRemaining = timerDuration;
  let timerEndAt = 0;
  let timerInterval = null;
  let timerModeLabel = "โค้ด 35 นาที";
  let timerIsFocus = true;

  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    $("timer-display").textContent = formatTime(timerRemaining);
    $("timer-bar").style.transform = `scaleX(${1 - timerRemaining / timerDuration})`;
    document.title = timerInterval ? `${formatTime(timerRemaining)} ${timerModeLabel} | 100K` : DEFAULT_TITLE;
    const mins = state.focusLog[getTodayKey()] || 0;
    $("focus-today").textContent = mins ? `วันนี้โฟกัสไปแล้ว ${mins} นาที` : "รอบโฟกัสที่จบครบได้ +15 XP (รอบพักไม่นับ)";
  }

  function saveTimer() {
    try {
      if (timerEndAt) {
        localStorage.setItem(TIMER_KEY, JSON.stringify({ endAt: timerEndAt, duration: timerDuration, label: timerModeLabel, focus: timerIsFocus }));
      } else {
        localStorage.removeItem(TIMER_KEY);
      }
    } catch (e) {
      // the timer still runs for this visit
    }
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerEndAt = 0;
    saveTimer();
    $("timer-start-btn").textContent = "เริ่ม";
    updateTimerUI();
  }

  function finishTimer() {
    stopTimer();
    timerRemaining = timerDuration;
    let msg = `จบรอบ ${timerModeLabel}`;
    if (timerIsFocus) {
      const key = getTodayKey();
      state.focusLog[key] = (state.focusLog[key] || 0) + Math.round(timerDuration / 60);
      state.bonusXp = (state.bonusXp || 0) + FOCUS_XP;
      saveState();
      renderHUD();
      renderHeatmap();
      msg += `, +${FOCUS_XP} XP`;
    } else {
      msg += " ได้เวลากลับมาโฟกัส";
    }
    updateTimerUI();
    playTone("timer");
    showToast(msg);
    if (document.hidden && "Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("100K", { body: msg });
      } catch (e) {
        // some mobile browsers only allow notifications from a service worker
      }
    }
  }

  function tick() {
    timerRemaining = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
    if (timerRemaining <= 0) finishTimer();
    else updateTimerUI();
  }

  function runTimer(endAt) {
    timerEndAt = endAt;
    saveTimer();
    $("timer-start-btn").textContent = "หยุดชั่วคราว";
    timerInterval = setInterval(tick, 1000);
    tick();
  }

  function markActive(nodes, activeEl) {
    nodes.forEach((n) => n.setAttribute("aria-pressed", String(n === activeEl)));
  }

  function applyPreset(btn) {
    timerDuration = Number(btn.dataset.mins) * 60;
    timerRemaining = timerDuration;
    timerModeLabel = btn.textContent.trim();
    timerIsFocus = btn.dataset.kind !== "break";
  }

  function initTimer() {
    const presets = document.querySelectorAll(".preset-btn");
    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        stopTimer();
        markActive(presets, btn);
        applyPreset(btn);
        updateTimerUI();
      });
    });

    $("timer-start-btn").addEventListener("click", () => {
      if (timerInterval) {
        stopTimer();
        return;
      }
      if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(() => {});
      }
      runTimer(Date.now() + timerRemaining * 1000);
    });

    $("timer-reset-btn").addEventListener("click", () => {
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
    if (saved && Number.isFinite(saved.endAt) && Number.isFinite(saved.duration) && saved.duration > 0 && saved.duration <= 3600) {
      const match = Array.from(presets).find((b) => Number(b.dataset.mins) * 60 === saved.duration);
      if (match) {
        markActive(presets, match);
        applyPreset(match);
      }
      timerDuration = saved.duration;
      timerModeLabel = saved.label || timerModeLabel;
      timerIsFocus = saved.focus !== false;
      runTimer(saved.endAt);
    } else {
      updateTimerUI();
    }
  }

  // ---------- Controls ----------
  function initControls() {
    const applyTheme = () => {
      document.documentElement.setAttribute("data-theme", state.theme);
      $("theme-toggle-btn").setAttribute("aria-pressed", String(state.theme === "dark"));
    };
    const applySound = () => {
      $("sound-toggle-btn").setAttribute("aria-pressed", String(state.sound));
    };
    applyTheme();
    applySound();

    $("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    $("sound-toggle-btn").addEventListener("click", () => {
      state.sound = !state.sound;
      saveState();
      applySound();
      if (state.sound) playTone("check");
    });

    // Week map: click a tile to open it; arrow keys walk the map.
    const path = $("path");
    path.addEventListener("click", (e) => {
      const tile = e.target.closest(".tile");
      if (tile) selectWeek(Number(tile.dataset.week));
    });
    path.addEventListener("keydown", (e) => {
      const tile = e.target.closest(".tile");
      const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1, Home: -24, End: 24 }[e.key];
      if (!tile || !step) return;
      e.preventDefault();
      selectWeek(Number(tile.dataset.week) + step);
      path.querySelector(`[data-week="${selectedWeek}"]`).focus();
    });
    window.addEventListener("hashchange", route);

    $("jump-next-btn").addEventListener("click", () => {
      const cur = currentWeek();
      if (cur && cur === selectedWeek) showToast("นี่คือสัปดาห์ปัจจุบันแล้ว");
      selectWeek(cur || 24);
      if (!cur) showToast("ครบทั้ง 24 สัปดาห์แล้ว");
      $("week-title").focus({ preventScroll: true });
    });

    $("schedule-text").addEventListener("click", (e) => {
      if (!e.target.closest("[data-set-start]")) return;
      showView("roadmap");
      const input = $("start-date-input");
      input.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
      input.focus({ preventScroll: true });
      if (input.showPicker) try { input.showPicker(); } catch (err) { /* needs a user gesture in some browsers */ }
    });

    const startInput = $("start-date-input");
    startInput.value = state.startDate;
    startInput.addEventListener("change", () => {
      state.startDate = /^\d{4}-\d{2}-\d{2}$/.test(startInput.value) ? startInput.value : "";
      saveState();
      renderHUD();
      renderPath();
    });

    $("daily-habits-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".habit");
      if (btn) toggleHabit(btn.dataset.habit);
    });

    // Data menu: close on outside click or Escape.
    const menu = $("data-menu");
    document.addEventListener("click", (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });

    $("export-btn").addEventListener("click", () => {
      state.lastBackup = getTodayKey();
      saveState();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `roadmap-100k-backup-${getTodayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      menu.open = false;
      renderBackupNote();
      showToast("ดาวน์โหลดไฟล์ Backup แล้ว");
    });

    const fileInput = $("import-file-input");
    $("import-btn").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      fileInput.value = "";
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        let parsed;
        try {
          parsed = JSON.parse(String(reader.result));
          if (!isObj(parsed) || !isObj(parsed.completedTasks)) throw new Error("not a backup");
        } catch (err) {
          showToast("ไฟล์นี้ไม่ใช่ Backup ของ 100K");
          return;
        }
        if (!confirm("ข้อมูลในเครื่องนี้จะถูกแทนที่ด้วยไฟล์ Backup ทั้งหมด ดำเนินการต่อไหมครับ?")) return;
        state = normalize(parsed);
        lastRankLevel = computeMetrics().rank.level; // no level-up fanfare for restored XP
        saveState();
        applyTheme();
        applySound();
        $("start-date-input").value = state.startDate;
        menu.open = false;
        renderAll();
        showToast("กู้คืนความคืบหน้าแล้ว");
      };
      reader.readAsText(file);
    });

    $("reset-btn").addEventListener("click", () => {
      const where = cloud && cloud.user ? "ทุกเครื่องที่ซิงก์ไว้" : "เครื่องนี้";
      if (!confirm(`ล้างความคืบหน้าทั้งหมดใน${where}เพื่อเริ่มใหม่ใช่ไหมครับ? (แนะนำให้ดาวน์โหลด Backup ก่อน)`)) return;
      state = Object.assign(defaultState(), { theme: state.theme, sound: state.sound });
      lastRankLevel = 1;
      saveState();
      stopTimer();
      $("start-date-input").value = "";
      menu.open = false;
      selectWeek(1);
      renderAll();
      showToast("ล้างข้อมูลแล้ว เริ่มใหม่ได้เลย");
    });

    // Redraw everything after state was replaced from elsewhere (another tab, the cloud).
    onStateReplaced = () => {
      lastRankLevel = computeMetrics().rank.level;
      applyTheme();
      applySound();
      $("start-date-input").value = state.startDate;
      renderAll();
    };
    // Another tab saved: take its progress instead of overwriting it with ours on the next click.
    window.addEventListener("storage", (e) => {
      if (e.key !== STORAGE_KEY) return;
      state = loadState();
      onStateReplaced();
    });

    // Keep "today" honest when the tab stays open past midnight.
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) checkDayChange();
    });
    setInterval(checkDayChange, 60000);
  }

  // ---------- Cloud sync (Firestore) ----------
  // One document per Google account: users/{uid} = { data: JSON of the state, updatedAt }.
  // localStorage stays the working copy; the cloud copy follows it, and the newest change wins.
  // Theme and sound stay per device.
  const SYNC_KEY = "roadmap_100k_sync_v1"; // { on: signed in on this device, seen: last cloud updatedAt this device holds }
  const FIREBASE_SDK = "https://www.gstatic.com/firebasejs/12.6.0/";
  // Public web config (not a secret): access is guarded by the rules in firestore.rules.
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyB_O02SytKdenumUbBSBLb0xvsbjaAGJrk",
    authDomain: "roadto100k.firebaseapp.com",
    projectId: "roadto100k",
    storageBucket: "roadto100k.firebasestorage.app",
    messagingSenderId: "236811558375",
    appId: "1:236811558375:web:3ec77d79b1e7ddda84b142"
  };
  const LOCAL_ONLY = ["theme", "sound"];

  function syncMeta() {
    try {
      return JSON.parse(localStorage.getItem(SYNC_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function setSyncMeta(patch) {
    try {
      localStorage.setItem(SYNC_KEY, JSON.stringify(Object.assign(syncMeta(), patch)));
    } catch (e) {}
  }

  function syncErrText(err) {
    const code = String((err && (err.code || err.message)) || "");
    if (/permission-denied|unauthenticated/.test(code)) return "ซิงก์ไม่ได้ เพราะสิทธิ์บัญชีหมดอายุ ลองออกแล้วเข้าสู่ระบบใหม่";
    if (/unavailable|network|offline|deadline/.test(code)) return "ออฟไลน์อยู่ จะซิงก์ให้เองเมื่อกลับมาออนไลน์";
    if (/resource-exhausted|quota/.test(code)) return "วันนี้ใช้โควตาซิงก์ฟรีหมดแล้ว พรุ่งนี้จะซิงก์ต่อ";
    return "ซิงก์ไม่สำเร็จ ลองรีเฟรชหน้า";
  }

  function cloudPayload(s) {
    const data = Object.assign({}, s);
    LOCAL_ONLY.forEach((k) => delete data[k]);
    return { data: JSON.stringify(data), updatedAt: s.updatedAt };
  }
  function fromCloud(doc) {
    let raw;
    try {
      raw = JSON.parse(doc.data);
    } catch (e) {
      return null;
    }
    const s = normalize(Object.assign(raw, { theme: state.theme, sound: state.sound }));
    s.updatedAt = Number(doc.updatedAt) || s.updatedAt;
    return s;
  }

  // Both sides changed since they last met (e.g. one device was offline): keep progress from both.
  function mergeStates(local, remote) {
    const m = normalize(JSON.parse(JSON.stringify(remote)));
    Object.assign(m.completedTasks, local.completedTasks);
    Object.assign(m.weekNotes, local.weekNotes);
    for (const [k, day] of Object.entries(local.dailyLogs)) m.dailyLogs[k] = Object.assign({}, m.dailyLogs[k], day);
    for (const [k, min] of Object.entries(local.focusLog)) m.focusLog[k] = Math.max(min, m.focusLog[k] || 0);
    m.bonusXp = Math.max(local.bonusXp, m.bonusXp);
    m.startDate = local.startDate || m.startDate;
    if (local.lastBackup > m.lastBackup) m.lastBackup = local.lastBackup;
    for (const [k, r] of Object.entries(local.reviews)) if (!m.reviews[k] || r.due > m.reviews[k].due) m.reviews[k] = r;
    m.theme = local.theme;
    m.sound = local.sound;
    return m;
  }
  console.assert(
    (() => {
      const a = normalize({ completedTasks: { w1_1: true }, dailyLogs: { "2026-12-01": { code: true } }, focusLog: { "2026-12-01": 25 }, bonusXp: 15 });
      const b = normalize({ completedTasks: { w2_1: true }, dailyLogs: { "2026-12-01": { shadow: true } }, focusLog: { "2026-12-01": 50 }, bonusXp: 30 });
      const m = mergeStates(a, b);
      return m.completedTasks.w1_1 && m.completedTasks.w2_1 && m.dailyLogs["2026-12-01"].code && m.dailyLogs["2026-12-01"].shadow && m.focusLog["2026-12-01"] === 50 && m.bonusXp === 30;
    })(),
    "mergeStates lost progress"
  );

  function replaceState(next) {
    state = next;
    writeLocal();
    onStateReplaced();
  }

  let pushTimer = null;
  function schedulePush() {
    if (!cloud || !cloud.ref) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushNow, 1200); // typing a note shouldn't write on every key
  }
  function pushNow() {
    clearTimeout(pushTimer);
    pushTimer = null;
    if (!cloud || !cloud.ref) return;
    const stamp = state.updatedAt;
    cloud.fs
      .setDoc(cloud.ref, cloudPayload(state))
      .then(() => setSyncMeta({ seen: stamp }))
      .catch((err) => showToast(`${syncErrText(err)} ข้อมูลยังอยู่ในเครื่องนี้`));
  }

  function onRemote(snap) {
    if (snap.metadata.hasPendingWrites) return; // our own write echoing back
    const remote = snap.exists() ? fromCloud(snap.data()) : null;
    const first = cloud.first;
    cloud.first = false;
    if (!remote) {
      if (hasProgress(state) || state.startDate) pushNow(); // first sign-in anywhere: upload this device
      return;
    }
    if (remote.updatedAt === state.updatedAt) return;
    // On connect, local edits made since the last sync (offline, or before signing in) get merged, not dropped.
    const localDirty = first && hasProgress(state) && state.updatedAt > (syncMeta().seen || 0);
    if (localDirty) {
      replaceState(Object.assign(mergeStates(state, remote), { updatedAt: Date.now() }));
      pushNow();
      showToast("รวมความคืบหน้าจากเครื่องนี้กับบน cloud แล้ว");
    } else if (remote.updatedAt > state.updatedAt || first) {
      if (pushTimer) return; // we have a newer local change on its way up
      replaceState(remote);
      setSyncMeta({ seen: remote.updatedAt });
    }
  }

  function loadFirebase() {
    return Promise.all(["firebase-app.js", "firebase-auth.js", "firebase-firestore.js"].map((f) => import(FIREBASE_SDK + f))).then(([appMod, authMod, fs]) => {
      const app = appMod.initializeApp(FIREBASE_CONFIG);
      return { app, auth: authMod.getAuth(app), authMod, db: fs.getFirestore(app), fs };
    });
  }

  function renderSyncButton() {
    const user = cloud && cloud.user;
    $("sync-btn").textContent = user ? `ออกจากระบบ (${user.email || "Google"})` : "เข้าสู่ระบบ Google เพื่อ sync";
    renderBackupNote();
  }

  function attach(user) {
    if (cloud.user && cloud.user.uid === user.uid) return;
    detach();
    cloud.user = user;
    cloud.first = true;
    cloud.ref = cloud.fs.doc(cloud.db, "users", user.uid);
    cloud.unsub = cloud.fs.onSnapshot(cloud.ref, onRemote, (err) => showToast(syncErrText(err)));
    setSyncMeta({ on: true });
    renderSyncButton();
  }
  function detach() {
    if (cloud.unsub) cloud.unsub();
    cloud.user = cloud.ref = cloud.unsub = null;
    renderSyncButton();
  }

  let loading = null;
  function connectCloud() {
    if (cloud) return Promise.resolve(cloud);
    if (!loading) {
      loading = loadFirebase().then((c) => {
        cloud = c;
        // Fires once with the remembered account (or null), then on every sign-in/out.
        c.authMod.onAuthStateChanged(c.auth, (user) => (user ? attach(user) : detach()));
        return c;
      });
      loading.catch(() => (loading = null));
    }
    return loading;
  }

  function initSync() {
    if (syncMeta().on) connectCloud().catch(() => {}); // offline: stay local, try again next load

    $("sync-btn").addEventListener("click", () => {
      $("data-menu").open = false;
      if (cloud && cloud.user) {
        if (!confirm("ออกจากระบบ? ความคืบหน้ายังอยู่ในเครื่องนี้ แต่จะไม่ซิงก์จนกว่าจะเข้าสู่ระบบใหม่")) return;
        if (pushTimer) pushNow();
        setSyncMeta({ on: false });
        cloud.authMod.signOut(cloud.auth);
        return;
      }
      connectCloud()
        .then((c) => c.authMod.signInWithPopup(c.auth, new c.authMod.GoogleAuthProvider()))
        .catch((err) => {
          if (err && (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request")) return;
          showToast(err && err.code ? `เข้าสู่ระบบไม่สำเร็จ (${err.code})` : "โหลดระบบซิงก์ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่");
        });
    });

    // Leaving with a change still waiting: send it now (the next load merges it if this doesn't land).
    window.addEventListener("pagehide", () => {
      if (pushTimer) pushNow();
    });
  }


  // ---------- Views (วันนี้ / สัปดาห์ / Roadmap / เส้นทาง / ตัวช่วย) ----------
  const VIEWS = ["today", "week", "roadmap", "career", "help"];
  let currentView = "today";
  function showView(v) {
    if (!VIEWS.includes(v)) v = "today";
    const changed = v !== currentView;
    currentView = v;
    document.querySelectorAll(".view").forEach((el) => (el.hidden = el.dataset.view !== v));
    document.querySelectorAll(".tab").forEach((t) => {
      if (t.dataset.view === v) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    const want = v === "week" ? `#week-${selectedWeek}` : `#${v}`;
    if (location.hash !== want) history.replaceState(null, "", want);
    if (changed) window.scrollTo(0, 0);
  }
  function route() {
    const n = weekFromHash();
    if (n) {
      if (n !== selectedWeek) selectWeek(n);
      showView("week");
    } else showView(location.hash.slice(1) || "today");
  }

  // ---------- Spaced review: finished tasks come back after 1, 3, 7, 21 and 60 days ----------
  const REVIEW_GAPS = [0, 1, 3, 7, 21, 60];
  const REVIEW_XP = 5;
  function addDays(key, n) {
    const [y, m, d] = key.split("-").map(Number);
    const dt = new Date(y, m - 1, d + n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }
  console.assert(addDays("2026-12-30", 3) === "2027-01-02", "addDays crosses the year");
  function dueReviews() {
    const today = getTodayKey();
    return ALL_TASKS.filter((t) => state.completedTasks[t.id]).filter((t) => {
      const r = state.reviews[t.id];
      return !r || r.due <= today; // tasks ticked before reviews existed are due once
    });
  }
  function renderReview() {
    const box = $("review-box");
    if (!box) return;
    const due = dueReviews();
    $("review-count").textContent = due.length ? `${due.length} ข้อ` : "";
    if (!due.length) {
      const any = ALL_TASKS.some((t) => state.completedTasks[t.id]);
      box.innerHTML = `<img class="illo empty-illo" src="illo/review.svg" alt="" width="200" height="160" /><p class="empty">${any ? "ยังไม่มีเรื่องถึงรอบทวนวันนี้ เรื่องที่ติ๊กไว้จะกลับมาตามรอบ 1, 3, 7 และ 21 วัน" : "ติ๊กภารกิจในหน้าสัปดาห์ก่อน แล้วพรุ่งนี้มันจะกลับมาให้ทวนที่นี่"}</p>`;
      return;
    }
    const t = due[0];
    const w = ALL_WEEKS.find((x) => x.tasks.includes(t));
    box.innerHTML = `
      <p class="label">สัปดาห์ที่ ${w.week} · ${esc(w.title)}</p>
      <p class="review-q">${esc(t.text)}</p>
      <p class="muted small">อธิบายออกมาจากความจำ 1 นาที ว่าทำอะไรไป และทำไมทำแบบนั้น แล้วค่อยกดตอบ</p>
      <div class="review-actions">
        <button type="button" class="btn btn-primary" data-rev="ok">จำได้</button>
        <button type="button" class="btn" data-rev="again">ยังไม่แน่ใจ</button>
        <button type="button" class="link-btn" data-rev="ai">ให้ AI ถามฉัน</button>
      </div>`;
    box.querySelectorAll("[data-rev]").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.dataset.rev === "ai") {
          selectWeek(w.week);
          showView("week");
          askTutor(w, `ถามคำถามฉัน 3 ข้อทีละข้อ เกี่ยวกับภารกิจนี้: "${t.text}" รอให้ฉันตอบก่อนทุกข้อ`, "ถามฉันเรื่องที่ต้องทวน");
          return;
        }
        const prev = state.reviews[t.id] || { box: 1 };
        const ok = b.dataset.rev === "ok";
        const nb = ok ? Math.min(5, prev.box + (state.reviews[t.id] ? 1 : 0)) : 1;
        state.reviews[t.id] = { box: nb, due: addDays(getTodayKey(), REVIEW_GAPS[nb]) };
        state.bonusXp += REVIEW_XP;
        saveState();
        pop(b, ok ? `+${REVIEW_XP} XP` : "อีกพรุ่งนี้นะ");
        renderReview();
        renderHUD();
      })
    );
  }

  // ---------- AI Tutor (Gemini via Firebase AI Logic, guarded by App Check) ----------
  // flash-lite: on the free tier the larger models answer 429 "overloaded" (checked 2026-12-08).
  const TUTOR_MODEL = "gemini-3.5-flash-lite";
  const TUTOR_TIMEOUT_MS = 60000;
  const RECAPTCHA_KEY = "6LeqaEIuAAAAACQpavc9Lbkwp7V8Q0d16I8lkzdE";
  let aiReady = null;
  const chats = {}; // week -> { chat, log: [{who, text}] }, this tab only
  const drafts = {}; // week -> unsent text, survives panel re-renders
  function loadAI() {
    if (!aiReady) {
      aiReady = connectCloud()
        .then((c) => Promise.all([c, import(FIREBASE_SDK + "firebase-ai.js"), import(FIREBASE_SDK + "firebase-app-check.js")]))
        .then(([c, aiMod, ac]) => {
          ac.initializeAppCheck(c.app, { provider: new ac.ReCaptchaEnterpriseProvider(RECAPTCHA_KEY), isTokenAutoRefreshEnabled: true });
          return { ai: aiMod.getAI(c.app, { backend: new aiMod.GoogleAIBackend() }), aiMod };
        });
      aiReady.catch(() => (aiReady = null));
    }
    return aiReady;
  }
  // The free Gemini quota is shared by the whole project, so only signed-in people use it.
  // shortcut: a client-side check only (App Check stops other sites, not someone editing this page), add a server proxy if the quota is abused.
  function requireSignIn() {
    return connectCloud()
      .then((c) => c.auth.authStateReady().then(() => c.auth.currentUser))
      .then((user) => {
        if (!user) throw new Error("signin-required");
      });
  }
  function tutorFor(w) {
    if (chats[w.week]) return Promise.resolve(chats[w.week]);
    return requireSignIn().then(loadAI).then(({ ai, aiMod }) => {
      const model = aiMod.getGenerativeModel(ai, {
        model: TUTOR_MODEL,
        systemInstruction:
          `คุณคือติวเตอร์เขียนโปรแกรมของผู้เรียนที่กำลังเปลี่ยนสายไปเป็น Remote Full-Stack / AI Engineer ภายใน 6 เดือน ` +
          `ตอนนี้อยู่สัปดาห์ที่ ${w.week}: ${w.title} (เป้าหมายเดือนนี้: ${w.monthGoal}) ภารกิจสัปดาห์นี้: ${w.tasks.map((t) => t.text).join("; ")}. ` +
          `ตอบเป็นภาษาไทย กระชับ ใช้ตัวอย่างจากชีวิตจริงหรืองานที่ผู้เรียนทำอยู่เมื่อช่วยให้เข้าใจ (ถามได้ถ้ายังไม่รู้ว่าเขาทำงานอะไร) ห้ามเฉลยโค้ดทั้งหมดในครั้งเดียว ให้ใบ้ทีละขั้นและถามกลับให้ผู้เรียนคิดเอง ` +
          `ถ้าผู้เรียนขอให้ทดสอบ ให้ถามทีละข้อและรอคำตอบก่อนเสมอ ถ้าตรวจโค้ด ให้ชี้ปัญหา 3 อันดับแรกพร้อมเหตุผล แล้วให้ผู้เรียนแก้เอง`
      });
      chats[w.week] = { chat: model.startChat(), log: [] };
      return chats[w.week];
    });
  }
  const ASK_LABELS = { teach: "สอนหัวข้อนี้", quiz: "ทดสอบฉัน 5 ข้อ", review: "ตรวจโค้ดของฉัน", project: "วางแผนโปรเจคบอส" };
  const ASKS = {
    teach: (w) => `สอนหัวข้อ "${w.title}" แบบเข้าใจง่าย เริ่มจากภาพรวม แล้วให้โจทย์เล็กๆ ข้อแรกให้ฉันลองทำ`,
    quiz: (w) => `ทดสอบความเข้าใจฉันเรื่อง "${w.title}" 5 ข้อ ถามทีละข้อ รอฉันตอบก่อน แล้วค่อยบอกว่าถูกหรือผิดพร้อมอธิบายสั้นๆ ข้อท้ายๆ ให้เป็นโจทย์เขียนโค้ดหรือสถานการณ์จริง`,
    review: () => `ฉันจะวางโค้ดหรือลิงก์ GitHub ในข้อความถัดไป ช่วยรีวิวให้หน่อย บอกปัญหา 3 อันดับแรก จุดที่ดีแล้ว และสิ่งที่บริษัทจะดูตอนสัมภาษณ์`,
    project: (w) => `ช่วยวางแผนโปรเจค "${w.title}" ให้หน่อย แตกเป็นขั้นเล็กๆ ที่ทำเสร็จได้ทีละ 30 ถึง 35 นาที (ฉันมีเวลาเรียนวันละ 1 ชั่วโมง) บอก feature ขั้นต่ำที่ต้องมี และโครง README ที่ทำให้ดูเป็นมืออาชีพ แต่ไม่ต้องเขียนโค้ดให้`
  };
  function drawLog(panel, entry) {
    const log = panel.querySelector(".tutor-log");
    log.innerHTML = entry.log
      .map((m) =>
        m.who === "err"
          ? `<div class="msg msg-err" title="${esc(m.detail || "")}">${esc(m.text)} <button type="button" class="link-btn retry-btn">ลองอีกครั้ง</button></div>`
          : `<div class="msg msg-${m.who}">${m.who === "ai" ? md(m.text) : esc(m.show || m.text).replace(/\n/g, "<br>")}</div>`
      )
      .join("");
    log.hidden = !entry.log.length;
    log.scrollTop = log.scrollHeight;
  }
  // Just enough markdown for tutor replies: code blocks, `code`, **bold**, line breaks. Escapes first, so no HTML gets through.
  function md(text) {
    return esc(text)
      .split(/```[a-zA-Z]*\n?/)
      .map((part, i) => (i % 2 ? `<pre><code>${part.replace(/\n$/, "")}</code></pre>` : part.replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")))
      .join("");
  }
  console.assert(md("**a** `b`\n```js\nx<1\n```") === "<strong>a</strong> <code>b</code><br><pre><code>x&lt;1</code></pre>", "md()");
  let tutorBusy = false;
  const lastAsk = {}; // week -> [text, show] for "ลองอีกครั้ง"
  function askTutor(w, text, show) {
    const panel = $("week-panel");
    if (tutorBusy || !text.trim()) return;
    tutorBusy = true;
    lastAsk[w.week] = [text, show];
    const prior = ((chats[w.week] && chats[w.week].log) || []).filter((m) => m.who !== "err");
    if (chats[w.week]) chats[w.week].log = prior;
    panel.querySelectorAll(".tutor button, .tutor-input").forEach((el) => (el.disabled = true));
    const pending = { log: [...prior, { who: "me", text, show }, { who: "ai", text: aiReady ? "กำลังคิด…" : "กำลังเชื่อมต่อ AI ครั้งแรกอาจใช้เวลาราว 20 วินาที…" }] };
    drawLog(panel, pending);
    tutorFor(w)
      .then((entry) => {
        entry.log.push({ who: "me", text, show });
        const reply = { who: "ai", text: "" };
        entry.log.push(reply);
        const streamed = entry.chat.sendMessageStream(text).then(async (res) => {
          for await (const chunk of res.stream) {
            reply.text += chunk.text();
            if (selectedWeek === w.week) drawLog($("week-panel"), entry);
          }
        });
        const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), TUTOR_TIMEOUT_MS));
        return Promise.race([streamed, timeout]);
      })
      .catch((err) => {
        const msg = String((err && (err.code || err.message)) || err);
        const why = /signin-required/.test(msg) ? "AI Tutor ใช้ได้หลังเข้าสู่ระบบ Google: เปิดเมนูตั้งค่า แล้วกดเข้าสู่ระบบ" : /Failed to fetch|NetworkError|dynamically imported/i.test(msg) ? "เชื่อมต่ออินเทอร์เน็ตไม่ได้ ตรวจเน็ตแล้วลองอีกครั้ง" : /overloaded/i.test(msg) ? "ระบบ AI ฟรีคนใช้เยอะอยู่ ลองใหม่อีกสักครู่" : /timeout/i.test(msg) ? "AI ตอบช้าเกินไป ลองถามใหม่อีกครั้ง" : /quota|429|exhausted/i.test(msg) ? "ใช้โควตาฟรีวันนี้หมดแล้ว ลองใหม่พรุ่งนี้" : /app-check|appCheck|recaptcha/i.test(msg) ? "ระบบป้องกันการใช้ผิด (App Check) ยังไม่ผ่าน ลองรีเฟรชหน้า" : "เรียก AI ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่";
        const entry = chats[w.week] || (chats[w.week] = { chat: null, log: [] });
        if (entry.log.length && entry.log[entry.log.length - 1].who === "ai" && !entry.log[entry.log.length - 1].text) entry.log.pop();
        if (!entry.log.length || entry.log[entry.log.length - 1].who !== "me") entry.log.push({ who: "me", text, show });
        entry.log.push({ who: "err", text: why, detail: msg.slice(0, 300) });
        if (selectedWeek === w.week) drawLog($("week-panel"), entry);
        if (!entry.chat) delete chats[w.week]; // the model never loaded: build it fresh on retry
      })
      .finally(() => {
        tutorBusy = false;
        $("week-panel").querySelectorAll(".tutor button, .tutor-input").forEach((el) => (el.disabled = false));
      });
  }
  function bindTutor(panel, w) {
    if (chats[w.week]) drawLog(panel, chats[w.week]);
    else panel.querySelector(".tutor-log").hidden = true;
    panel.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => askTutor(w, ASKS[b.dataset.ask](w), ASK_LABELS[b.dataset.ask])));
    panel.querySelector(".tutor-log").addEventListener("click", (e) => {
      if (!e.target.closest(".retry-btn") || !lastAsk[w.week]) return;
      const entry = chats[w.week];
      if (entry) {
        const lastMe = entry.log.map((m) => m.who).lastIndexOf("me");
        entry.log = entry.log.slice(0, Math.max(0, lastMe)); // drop the failed turn; it is re-sent
      }
      askTutor(w, ...lastAsk[w.week]);
    });
    const form = panel.querySelector(".tutor-form");
    const input = panel.querySelector(".tutor-input");
    input.value = drafts[w.week] || "";
    input.addEventListener("input", () => (drafts[w.week] = input.value));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value;
      if (tutorBusy || !text.trim()) return;
      input.value = "";
      drafts[w.week] = "";
      askTutor(w, text);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) form.requestSubmit();
    });
  }

  // ---------- Install (PWA) ----------
  function initInstall() {
    if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return; // file:// stays a plain page
    navigator.serviceWorker.register("sw.js").catch(() => {});
    const btn = $("install-btn");
    let prompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      prompt = e;
      btn.hidden = false;
    });
    btn.addEventListener("click", () => {
      $("data-menu").open = false;
      if (!prompt) return;
      prompt.prompt();
      prompt.userChoice.finally(() => {
        prompt = null;
        btn.hidden = true;
      });
    });
    window.addEventListener("appinstalled", () => {
      btn.hidden = true;
      showToast("ติดตั้งแล้ว เปิดได้จากหน้าจอหลัก");
    });
  }

  // ---------- Boot ----------
  const DEFAULT_TITLE = document.title;
  lastRankLevel = computeMetrics().rank.level;
  selectedWeek = weekFromHash() || currentWeek() || 24;
  initControls();
  initCareer();
  initTimer();
  renderAll();
  initSync();
  initInstall();
  route();
})();
