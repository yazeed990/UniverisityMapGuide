import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Users,
  Box,
  Monitor,
  Coffee,
  Home,
  Building,
  BookOpen,
  Wifi,
  Printer,
  GraduationCap,
} from "lucide-react";

const BuildingMap = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [currentFloor, setCurrentFloor] = useState(1);
  const canvasRef = useRef(null);

  const rooms = [
    // الدور الأرضي
    {
      id: 1,
      name: "معمل البرمجة 101",
      type: "lab",
      floor: 1,
      x: 50,
      y: 100,
      width: 160,
      height: 110,
      color: "#10b981",
      capacity: 35,
      equipment: "أجهزة HP، شاشات Dell",
    },
    {
      id: 2,
      name: "معمل البرمجة 102",
      type: "lab",
      floor: 1,
      x: 230,
      y: 100,
      width: 160,
      height: 110,
      color: "#10b981",
      capacity: 35,
      equipment: "أجهزة HP، شاشات Dell",
    },
    {
      id: 3,
      name: "قاعة المحاضرات الكبرى",
      type: "classroom",
      floor: 1,
      x: 410,
      y: 100,
      width: 190,
      height: 130,
      color: "#3b82f6",
      capacity: 120,
      equipment: "بروجكتر، نظام صوت",
    },
    {
      id: 4,
      name: "قاعة 103",
      type: "classroom",
      floor: 1,
      x: 620,
      y: 100,
      width: 150,
      height: 110,
      color: "#3b82f6",
      capacity: 60,
      equipment: "بروجكتر، سبورة ذكية",
    },
    {
      id: 5,
      name: "مكتبة الكلية",
      type: "library",
      floor: 1,
      x: 790,
      y: 100,
      width: 160,
      height: 130,
      color: "#f59e0b",
      capacity: 40,
      equipment: "كتب، مراجع، أجهزة بحث",
    },

    {
      id: 6,
      name: "استراحة الطلاب",
      type: "lounge",
      floor: 1,
      x: 50,
      y: 230,
      width: 140,
      height: 100,
      color: "#fbbf24",
      capacity: 30,
      equipment: "طاولات، كراسي مريحة",
    },
    {
      id: 7,
      name: "الكافتيريا",
      type: "canteen",
      floor: 1,
      x: 210,
      y: 230,
      width: 180,
      height: 100,
      color: "#f97316",
      capacity: 50,
      equipment: "بوفيه، منطقة جلوس",
    },
    {
      id: 8,
      name: "مصلى الطلاب",
      type: "prayer",
      floor: 1,
      x: 410,
      y: 250,
      width: 130,
      height: 80,
      color: "#22c55e",
      capacity: 25,
      equipment: "سجادات، مصاحف",
    },
    {
      id: 9,
      name: "مصلى الطالبات",
      type: "prayer",
      floor: 1,
      x: 560,
      y: 250,
      width: 130,
      height: 80,
      color: "#22c55e",
      capacity: 25,
      equipment: "سجادات، مصاحف",
    },
    {
      id: 10,
      name: "مخزن معدات",
      type: "storage",
      floor: 1,
      x: 710,
      y: 250,
      width: 90,
      height: 80,
      color: "#6b7280",
      capacity: 0,
      equipment: "معدات وأدوات",
    },
    {
      id: 11,
      name: "دورات المياه - طلاب",
      type: "restroom",
      floor: 1,
      x: 820,
      y: 250,
      width: 60,
      height: 80,
      color: "#a78bfa",
      capacity: 0,
      equipment: "",
    },
    {
      id: 12,
      name: "دورات المياه - طالبات",
      type: "restroom",
      floor: 1,
      x: 900,
      y: 250,
      width: 60,
      height: 80,
      color: "#a78bfa",
      capacity: 0,
      equipment: "",
    },

    {
      id: 13,
      name: "معمل الشبكات",
      type: "lab",
      floor: 1,
      x: 50,
      y: 350,
      width: 160,
      height: 110,
      color: "#10b981",
      capacity: 30,
      equipment: "Cisco Routers، Switches",
    },
    {
      id: 14,
      name: "معمل قواعد البيانات",
      type: "lab",
      floor: 1,
      x: 230,
      y: 350,
      width: 160,
      height: 110,
      color: "#10b981",
      capacity: 32,
      equipment: "SQL Server، Oracle",
    },
    {
      id: 15,
      name: "مركز الطباعة",
      type: "printing",
      floor: 1,
      x: 410,
      y: 350,
      width: 120,
      height: 90,
      color: "#8b5cf6",
      capacity: 10,
      equipment: "طابعات، ماسح ضوئي",
    },
    {
      id: 16,
      name: "قاعة اجتماعات",
      type: "meeting",
      floor: 1,
      x: 550,
      y: 350,
      width: 140,
      height: 90,
      color: "#8b5cf6",
      capacity: 20,
      equipment: "شاشة عرض، مكالمات فيديو",
    },
    {
      id: 17,
      name: "مكتب شؤون الطلاب",
      type: "office",
      floor: 1,
      x: 710,
      y: 350,
      width: 120,
      height: 110,
      color: "#ec4899",
      capacity: 5,
      equipment: "مكاتب، أرشيف",
    },
    {
      id: 18,
      name: "مكتب الإرشاد الأكاديمي",
      type: "office",
      floor: 1,
      x: 850,
      y: 350,
      width: 110,
      height: 110,
      color: "#ec4899",
      capacity: 4,
      equipment: "مكاتب، سجلات",
    },

    // الدور الأول
    {
      id: 19,
      name: "معمل الذكاء الاصطناعي",
      type: "lab",
      floor: 2,
      x: 50,
      y: 100,
      width: 180,
      height: 120,
      color: "#10b981",
      capacity: 30,
      equipment: "GPU Workstations، TensorFlow",
    },
    {
      id: 20,
      name: "معمل الأمن السيبراني",
      type: "lab",
      floor: 2,
      x: 250,
      y: 100,
      width: 180,
      height: 120,
      color: "#10b981",
      capacity: 28,
      equipment: "Kali Linux، Security Tools",
    },
    {
      id: 21,
      name: "معمل تطوير التطبيقات",
      type: "lab",
      floor: 2,
      x: 450,
      y: 100,
      width: 160,
      height: 120,
      color: "#10b981",
      capacity: 32,
      equipment: "Android Studio، Xcode",
    },
    {
      id: 22,
      name: "قاعة 201",
      type: "classroom",
      floor: 2,
      x: 630,
      y: 100,
      width: 150,
      height: 110,
      color: "#3b82f6",
      capacity: 70,
      equipment: "بروجكتر، صوتيات",
    },
    {
      id: 23,
      name: "قاعة 202",
      type: "classroom",
      floor: 2,
      x: 800,
      y: 100,
      width: 160,
      height: 110,
      color: "#3b82f6",
      capacity: 75,
      equipment: "بروجكتر، سبورة ذكية",
    },

    {
      id: 24,
      name: "غرفة المشاريع 1",
      type: "workstation",
      floor: 2,
      x: 50,
      y: 240,
      width: 140,
      height: 100,
      color: "#06b6d4",
      capacity: 15,
      equipment: "محطات عمل، طاولات",
    },
    {
      id: 25,
      name: "غرفة المشاريع 2",
      type: "workstation",
      floor: 2,
      x: 210,
      y: 240,
      width: 140,
      height: 100,
      color: "#06b6d4",
      capacity: 15,
      equipment: "محطات عمل، طاولات",
    },
    {
      id: 26,
      name: "غرفة المشاريع 3",
      type: "workstation",
      floor: 2,
      x: 370,
      y: 240,
      width: 140,
      height: 100,
      color: "#06b6d4",
      capacity: 15,
      equipment: "محطات عمل، طاولات",
    },
    {
      id: 27,
      name: "مختبر الأبحاث",
      type: "research",
      floor: 2,
      x: 530,
      y: 240,
      width: 160,
      height: 100,
      color: "#a855f7",
      capacity: 12,
      equipment: "High-end PCs، Research Tools",
    },
    {
      id: 28,
      name: "غرفة الخوادم",
      type: "utility",
      floor: 2,
      x: 710,
      y: 240,
      width: 110,
      height: 90,
      color: "#ef4444",
      capacity: 3,
      equipment: "Servers، Network Equipment",
    },
    {
      id: 29,
      name: "UPS و التبريد",
      type: "utility",
      floor: 2,
      x: 840,
      y: 240,
      width: 120,
      height: 90,
      color: "#ef4444",
      capacity: 0,
      equipment: "UPS، AC Units",
    },

    {
      id: 30,
      name: "مكتب عميد الكلية",
      type: "office",
      floor: 2,
      x: 50,
      y: 360,
      width: 130,
      height: 100,
      color: "#ec4899",
      capacity: 5,
      equipment: "مكتب، غرفة اجتماعات",
    },
    {
      id: 31,
      name: "مكاتب أعضاء هيئة التدريس",
      type: "office",
      floor: 2,
      x: 200,
      y: 360,
      width: 190,
      height: 100,
      color: "#ec4899",
      capacity: 8,
      equipment: "مكاتب، مكتبة",
    },
    {
      id: 32,
      name: "قاعة الاجتماعات الرئيسية",
      type: "meeting",
      floor: 2,
      x: 410,
      y: 360,
      width: 180,
      height: 100,
      color: "#8b5cf6",
      capacity: 30,
      equipment: "Video Conferencing، Projector",
    },
    {
      id: 33,
      name: "غرفة الاستقبال",
      type: "reception",
      floor: 2,
      x: 610,
      y: 360,
      width: 120,
      height: 100,
      color: "#f472b6",
      capacity: 5,
      equipment: "مكتب استقبال",
    },
    {
      id: 34,
      name: "قسم الجودة",
      type: "office",
      floor: 2,
      x: 750,
      y: 360,
      width: 110,
      height: 100,
      color: "#ec4899",
      capacity: 4,
      equipment: "مكاتب، أرشيف",
    },
    {
      id: 35,
      name: "أرشيف الكلية",
      type: "storage",
      floor: 2,
      x: 880,
      y: 360,
      width: 80,
      height: 100,
      color: "#6b7280",
      capacity: 0,
      equipment: "خزائن ملفات",
    },

    // الدور الثاني
    {
      id: 36,
      name: "معمل الوسائط المتعددة",
      type: "lab",
      floor: 3,
      x: 50,
      y: 100,
      width: 170,
      height: 120,
      color: "#10b981",
      capacity: 30,
      equipment: "Adobe Suite، iMacs",
    },
    {
      id: 37,
      name: "معمل تصميم الألعاب",
      type: "lab",
      floor: 3,
      x: 240,
      y: 100,
      width: 170,
      height: 120,
      color: "#10b981",
      capacity: 25,
      equipment: "Unity، Unreal Engine",
    },
    {
      id: 38,
      name: "معمل الحوسبة السحابية",
      type: "lab",
      floor: 3,
      x: 430,
      y: 100,
      width: 170,
      height: 120,
      color: "#10b981",
      capacity: 28,
      equipment: "AWS، Azure، Cloud Tools",
    },
    {
      id: 39,
      name: "قاعة 301",
      type: "classroom",
      floor: 3,
      x: 620,
      y: 100,
      width: 160,
      height: 110,
      color: "#3b82f6",
      capacity: 65,
      equipment: "بروجكتر",
    },
    {
      id: 40,
      name: "قاعة الندوات",
      type: "classroom",
      floor: 3,
      x: 800,
      y: 100,
      width: 160,
      height: 120,
      color: "#3b82f6",
      capacity: 100,
      equipment: "نظام صوت متطور، بروجكتر",
    },

    {
      id: 41,
      name: "استوديو التسجيل",
      type: "studio",
      floor: 3,
      x: 50,
      y: 240,
      width: 130,
      height: 90,
      color: "#8b5cf6",
      capacity: 8,
      equipment: "ميكروفونات، معدات تسجيل",
    },
    {
      id: 42,
      name: "غرفة الابتكار",
      type: "innovation",
      floor: 3,
      x: 200,
      y: 240,
      width: 150,
      height: 90,
      color: "#06b6d4",
      capacity: 20,
      equipment: "Whiteboard، Brainstorming Tools",
    },
    {
      id: 43,
      name: "مركز ريادة الأعمال",
      type: "entrepreneurship",
      floor: 3,
      x: 370,
      y: 240,
      width: 160,
      height: 90,
      color: "#f59e0b",
      capacity: 25,
      equipment: "محطات عمل، Mentoring Space",
    },
    {
      id: 44,
      name: "معمل IoT",
      type: "lab",
      floor: 3,
      x: 550,
      y: 240,
      width: 150,
      height: 90,
      color: "#10b981",
      capacity: 20,
      equipment: "Arduino، Raspberry Pi، Sensors",
    },
    {
      id: 45,
      name: "معمل Robotics",
      type: "lab",
      floor: 3,
      x: 720,
      y: 240,
      width: 140,
      height: 90,
      color: "#10b981",
      capacity: 18,
      equipment: "Robots، Controllers",
    },
    {
      id: 46,
      name: "ورشة التصنيع",
      type: "workshop",
      floor: 3,
      x: 880,
      y: 240,
      width: 80,
      height: 90,
      color: "#6b7280",
      capacity: 10,
      equipment: "3D Printer، Tools",
    },

    {
      id: 47,
      name: "مركز التدريب",
      type: "training",
      floor: 3,
      x: 50,
      y: 350,
      width: 180,
      height: 110,
      color: "#14b8a6",
      capacity: 40,
      equipment: "Training Equipment، Projector",
    },
    {
      id: 48,
      name: "قاعة الخريجين",
      type: "classroom",
      floor: 3,
      x: 250,
      y: 350,
      width: 170,
      height: 110,
      color: "#3b82f6",
      capacity: 50,
      equipment: "Seminar Setup",
    },
    {
      id: 49,
      name: "مكتب التطوير المهني",
      type: "office",
      floor: 3,
      x: 440,
      y: 350,
      width: 130,
      height: 110,
      color: "#ec4899",
      capacity: 6,
      equipment: "مكاتب، موارد",
    },
    {
      id: 50,
      name: "صالة الأنشطة",
      type: "lounge",
      floor: 3,
      x: 590,
      y: 350,
      width: 190,
      height: 110,
      color: "#fbbf24",
      capacity: 60,
      equipment: "طاولات، ألعاب، مساحة ترفيه",
    },
    {
      id: 51,
      name: "غرفة الاستراحة - أعضاء هيئة التدريس",
      type: "lounge",
      floor: 3,
      x: 800,
      y: 350,
      width: 160,
      height: 110,
      color: "#f59e0b",
      capacity: 15,
      equipment: "مطبخ صغير، جلسات",
    },
  ];

  const roomTypes = [
    { id: "all", label: "جميع الغرف", icon: Building, color: "#6b7280" },
    { id: "lab", label: "المعامل", icon: Monitor, color: "#10b981" },
    { id: "classroom", label: "قاعات الدراسة", icon: Users, color: "#3b82f6" },
    { id: "office", label: "المكاتب", icon: Home, color: "#ec4899" },
    {
      id: "workstation",
      label: "غرف المشاريع",
      icon: Monitor,
      color: "#06b6d4",
    },
    { id: "meeting", label: "قاعات الاجتماعات", icon: Users, color: "#8b5cf6" },
    { id: "lounge", label: "الاستراحات", icon: Coffee, color: "#f59e0b" },
    { id: "canteen", label: "الكافتيريا", icon: Coffee, color: "#f97316" },
    { id: "library", label: "المكتبة", icon: BookOpen, color: "#f59e0b" },
    { id: "prayer", label: "المصليات", icon: Home, color: "#22c55e" },
  ];

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || room.type === activeFilter;
    const matchesFloor = room.floor === currentFloor;
    return matchesSearch && matchesFilter && matchesFloor;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;

    canvas.width = 1000 * dpr;
    canvas.height = 500 * dpr;
    canvas.style.width = "1000px";
    canvas.style.height = "500px";
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, 1000, 500);

    // Draw background
    const gradient = ctx.createLinearGradient(0, 0, 1000, 500);
    gradient.addColorStop(0, "#f8fafc");
    gradient.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1000, 500);

    // Draw grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let i = 0; i < 1000; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 500);
      ctx.stroke();
    }
    for (let i = 0; i < 500; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(1000, i);
      ctx.stroke();
    }

    // Draw rooms
    filteredRooms.forEach((room) => {
      const isHovered = hoveredRoom === room.id;
      const isSelected = selectedRoom?.id === room.id;

      if (isHovered || isSelected) {
        ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 10;
      }

      const topOffset = isHovered ? -5 : 0;
      ctx.fillStyle = room.color;
      ctx.fillRect(room.x, room.y + topOffset, room.width, room.height);

      ctx.fillStyle = adjustBrightness(room.color, -30);
      ctx.beginPath();
      ctx.moveTo(room.x + room.width, room.y + topOffset);
      ctx.lineTo(room.x + room.width + 10, room.y + 10 + topOffset);
      ctx.lineTo(
        room.x + room.width + 10,
        room.y + room.height + 10 + topOffset
      );
      ctx.lineTo(room.x + room.width, room.y + room.height + topOffset);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = adjustBrightness(room.color, 20);
      ctx.beginPath();
      ctx.moveTo(room.x, room.y + topOffset);
      ctx.lineTo(room.x + 10, room.y - 10 + topOffset);
      ctx.lineTo(room.x + room.width + 10, room.y - 10 + topOffset);
      ctx.lineTo(room.x + room.width, room.y + topOffset);
      ctx.closePath();
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      ctx.strokeStyle = isSelected ? "#fff" : "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.strokeRect(room.x, room.y + topOffset, room.width, room.height);

      ctx.fillStyle = "#fff";
      ctx.font = "bold 13px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        room.name,
        room.x + room.width / 2,
        room.y + room.height / 2 + topOffset - 10
      );

      if (room.capacity > 0) {
        ctx.font = "11px Arial";
        ctx.fillText(
          `${room.capacity} مقعد`,
          room.x + room.width / 2,
          room.y + room.height / 2 + topOffset + 10
        );
      }

      if (isSelected) {
        const pulseSize = 8 + Math.sin(Date.now() / 200) * 2;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(
          room.x + room.width - 15,
          room.y + 15 + topOffset,
          pulseSize,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    });
  }, [filteredRooms, hoveredRoom, selectedRoom]);

  const adjustBrightness = (color, amount) => {
    const num = parseInt(color.replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, ((num >> 16) & 0xff) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
    const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
  };

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedRoom = filteredRooms.find(
      (room) =>
        x >= room.x &&
        x <= room.x + room.width &&
        y >= room.y &&
        y <= room.y + room.height
    );

    setSelectedRoom(clickedRoom || null);
  };

  const handleCanvasHover = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const room = filteredRooms.find(
      (room) =>
        x >= room.x &&
        x <= room.x + room.width &&
        y >= room.y &&
        y <= room.y + room.height
    );

    setHoveredRoom(room?.id || null);
    canvas.style.cursor = room ? "pointer" : "default";
  };

  const getRoomDescription = (type) => {
    const descriptions = {
      lab: "معمل مجهز بأحدث الأجهزة والبرامج للتدريب العملي",
      classroom: "قاعة دراسية مجهزة بأنظمة عرض وصوت متطورة",
      meeting: "غرفة اجتماعات مجهزة بنظام الاجتماعات عن بعد",
      workstation: "مساحة عمل تعاونية للمشاريع الطلابية",
      canteen: "كافتيريا مجهزة بمنطقة جلوس ومطبخ",
      storage: "مخزن للمعدات والمستلزمات",
      office: "مكتب إداري أو أكاديمي",
      utility: "غرفة للبنية التحتية التقنية",
      library: "مكتبة تحتوي على مراجع ومصادر علمية",
      prayer: "مصلى مجهز للصلاة",
      lounge: "منطقة استراحة وترفيه للطلاب",
      printing: "مركز للطباعة والنسخ",
      research: "مختبر للأبحاث العلمية المتقدمة",
      reception: "مكتب استقبال وخدمات",
      studio: "استوديو للتسجيل والإنتاج",
      innovation: "مساحة للابتكار والإبداع",
      entrepreneurship: "مركز لدعم رواد الأعمال",
      workshop: "ورشة عمل للتصنيع والنماذج",
      training: "مركز للتدريب والتطوير",
    };
    return descriptions[type] || "مرفق في كلية علوم الحاسب";
  };

  const floorNames = {
    1: "الدور الأرضي",
    2: "الدور الأول",
    3: "الدور الثاني",
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            خريطة كلية علوم الحاسب
          </h1>
          <p className="text-gray-600">جامعة حائل - تصفح المرافق والمعامل</p>
        </div>

        <div className="mb-4 relative">
          <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="ابحث عن قاعة أو معمل..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-12 pl-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg shadow-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {roomTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveFilter(type.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                  activeFilter === type.id
                    ? "bg-blue-600 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-50 shadow"
                }`}
              >
                <Icon className="w-4 h-4" />
                {type.label}
              </button>
            );
          })}
        </div>

        <div className="mb-4 flex gap-2">
          {[1, 2, 3].map((floor) => (
            <button
              key={floor}
              onClick={() => setCurrentFloor(floor)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentFloor === floor
                  ? "bg-green-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow"
              }`}
            >
              {floorNames[floor]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-4">
            <div className="mb-3">
              <h2 className="text-xl font-semibold text-gray-800">
                {floorNames[currentFloor]}
              </h2>
              <p className="text-sm text-gray-500">
                انقر على أي غرفة لعرض التفاصيل
              </p>
            </div>
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              onMouseMove={handleCanvasHover}
              className="w-full rounded-lg border-2 border-gray-100"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              معلومات الغرفة
            </h2>
            {selectedRoom ? (
              <div className="space-y-3">
                <div
                  className="w-full h-24 rounded-lg mb-3 flex items-center justify-center"
                  style={{ backgroundColor: selectedRoom.color }}
                >
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold">
                      {selectedRoom.name}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">النوع:</span>
                    <span className="text-gray-900 font-semibold">
                      {selectedRoom.type === "lab"
                        ? "معمل"
                        : selectedRoom.type === "classroom"
                        ? "قاعة دراسية"
                        : selectedRoom.type === "office"
                        ? "مكتب"
                        : selectedRoom.type === "meeting"
                        ? "قاعة اجتماعات"
                        : selectedRoom.type === "lounge"
                        ? "استراحة"
                        : selectedRoom.type === "canteen"
                        ? "كافتيريا"
                        : selectedRoom.type === "library"
                        ? "مكتبة"
                        : selectedRoom.type === "prayer"
                        ? "مصلى"
                        : selectedRoom.type === "workstation"
                        ? "غرفة مشاريع"
                        : "مرفق"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">الدور:</span>
                    <span className="text-gray-900 font-semibold">
                      {floorNames[selectedRoom.floor]}
                    </span>
                  </div>

                  {selectedRoom.capacity > 0 && (
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 font-medium">السعة:</span>
                      <span className="text-gray-900 font-semibold">
                        {selectedRoom.capacity} شخص
                      </span>
                    </div>
                  )}

                  {selectedRoom.equipment && (
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 font-medium block mb-1">
                        التجهيزات:
                      </span>
                      <span className="text-gray-900 text-sm">
                        {selectedRoom.equipment}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-1 text-sm">
                      وصف
                    </h3>
                    <p className="text-sm text-blue-800">
                      {getRoomDescription(selectedRoom.type)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                <Building className="w-12 h-12 mb-3" />
                <p className="text-center text-sm">
                  انقر على غرفة في الخريطة لعرض التفاصيل
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="bg-white rounded-xl p-3 shadow">
            <div className="text-2xl font-bold text-green-600">
              {rooms.filter((r) => r.type === "lab").length}
            </div>
            <div className="text-sm text-gray-600">معمل</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow">
            <div className="text-2xl font-bold text-blue-600">
              {rooms.filter((r) => r.type === "classroom").length}
            </div>
            <div className="text-sm text-gray-600">قاعة دراسية</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow">
            <div className="text-2xl font-bold text-purple-600">
              {rooms.filter((r) => r.type === "meeting").length}
            </div>
            <div className="text-sm text-gray-600">قاعة اجتماعات</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow">
            <div className="text-2xl font-bold text-pink-600">
              {rooms.filter((r) => r.type === "office").length}
            </div>
            <div className="text-sm text-gray-600">مكتب</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow">
            <div className="text-2xl font-bold text-cyan-600">
              {rooms.reduce((sum, r) => sum + r.capacity, 0)}
            </div>
            <div className="text-sm text-gray-600">إجمالي المقاعد</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildingMap;
