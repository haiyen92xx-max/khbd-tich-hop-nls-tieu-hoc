import React, { useState } from "react";
import { Upload, Sparkles, BookOpen, GraduationCap, Wand2, FileText, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const subjects = [
  "Tiếng Việt",
  "Toán",
  "Đạo đức",
  "Tự nhiên và Xã hội",
  "Khoa học",
  "Lịch sử và Địa lí",
  "Tin học",
  "Công nghệ",
  "Mĩ thuật",
  "Âm nhạc",
  "Hoạt động trải nghiệm"
];

const grades = ["Lớp 1", "Lớp 2", "Lớp 3", "Lớp 4", "Lớp 5"];

const suggestions = [
  {
    subject: "Tiếng Việt",
    grade: "Lớp 2",
    title: "Đọc hiểu qua tranh và âm thanh",
    desc: "Tích hợp hình ảnh, audio đọc mẫu và câu hỏi tương tác."
  },
  {
    subject: "Toán",
    grade: "Lớp 3",
    title: "Trò chơi luyện bảng nhân",
    desc: "Ứng dụng AI tạo câu hỏi phân hóa theo năng lực học sinh."
  },
  {
    subject: "Khoa học",
    grade: "Lớp 4",
    title: "Video mở đầu bài học",
    desc: "Gợi ý kịch bản video ngắn giúp học sinh khám phá hiện tượng."
  },
  {
    subject: "Lịch sử và Địa lí",
    grade: "Lớp 5",
    title: "Bản đồ số và tư liệu học tập",
    desc: "Khai thác bản đồ, hình ảnh, tư liệu số an toàn và phù hợp."
  },
  {
    subject: "Đạo đức",
    grade: "Lớp 1",
    title: "Tình huống đạo đức bằng tranh",
    desc: "AI hỗ trợ tạo tình huống gần gũi, dễ hiểu với học sinh nhỏ."
  },
  {
    subject: "Hoạt động trải nghiệm",
    grade: "Lớp 4",
    title: "Dự án nhỏ: Em dùng công nghệ an toàn",
    desc: "Lồng ghép năng lực số, làm việc nhóm và sản phẩm học tập."
  }
];

function Header() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-200">
          <Sparkles size={22} />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600">AI Education</p>
          <h2 className="text-lg font-bold text-slate-900">NLS - TIỂU HỌC</h2>
        </div>
      </div>

      <a
        href="#setup"
        className="hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700 md:inline-flex"
      >
        Bắt đầu tạo bài dạy
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-10 pt-6 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pb-16 md:pt-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm backdrop-blur">
          <Wand2 size={17} />
          Tạo kế hoạch bài dạy tích hợp NLS & AI
        </div>

        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
          NLS - <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">TIỂU HỌC</span>
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
          Trợ lý AI tích hợp Năng lực số vào Kế hoạch bài dạy. Tự động, thông minh và giữ nguyên định dạng gốc.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            "Bám GDPT 2018",
            "Gợi ý hoạt động số",
            "Xuất giáo án tiện chỉnh sửa"
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-100">
              <CheckCircle2 className="text-indigo-500" size={18} />
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="relative"
      >
        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-200 via-violet-200 to-fuchsia-100 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-2xl shadow-indigo-100 backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
              <GraduationCap size={30} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Quy trình thông minh</h3>
              <p className="text-sm text-slate-500">Nhập thông tin → tải giáo án → nhận gợi ý tích hợp</p>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            {[
              ["01", "Phân tích giáo án gốc", "Nhận diện mục tiêu, hoạt động, phương pháp và đánh giá."],
              ["02", "Đề xuất năng lực số", "Gợi ý công cụ, học liệu số, trò chơi, video, hoạt động AI."],
              ["03", "Hoàn thiện kế hoạch bài dạy", "Giữ cấu trúc rõ ràng, dễ chỉnh sửa, phù hợp giáo viên tiểu học."]
            ].map(([step, title, desc]) => (
              <div key={step} className="rounded-3xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white font-black text-indigo-600 shadow-sm">
                    {step}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function LessonSetup() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".docx")) {
      alert("Vui lòng tải lên file giáo án định dạng .docx");
      event.target.value = "";
      setFileName("");
      return;
    }

    setFileName(file.name);
  };

  const handleGenerate = () => {
    if (!subject || !grade || !fileName) {
      alert("Sếp vui lòng chọn đủ môn học, khối lớp và tải file .docx trước khi tạo kế hoạch bài dạy.");
      return;
    }

    alert(`Đã sẵn sàng tạo kế hoạch tích hợp NLS cho ${subject} - ${grade}. Đây là giao diện mẫu, Sếp có thể kết nối API AI ở bước tiếp theo.`);
  };

  return (
    <section id="setup" className="mx-auto grid w-full max-w-7xl gap-6 px-5 pb-16 md:grid-cols-[0.95fr_1.05fr] md:px-8">
      <div className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-indigo-50 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">Thiết lập bài dạy</h2>
            <p className="text-sm text-slate-500">Chọn thông tin cơ bản và tải giáo án gốc.</p>
          </div>
        </div>

        <div className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Môn học</span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="">Chọn môn học</option>
              {subjects.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Khối lớp</span>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="">Chọn khối lớp</option>
              {grades.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Tải lên giáo án .docx</span>
            <div className="relative rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50">
              <input
                type="file"
                accept=".docx"
                onChange={handleFileChange}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm">
                <Upload size={26} />
              </div>
              <p className="font-bold text-slate-800">Kéo thả hoặc bấm để tải file</p>
              <p className="mt-1 text-sm text-slate-500">Chỉ nhận định dạng .docx</p>
              {fileName && (
                <p className="mt-3 rounded-full bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
                  {fileName}
                </p>
              )}
            </div>
          </label>

          <button
            onClick={handleGenerate}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-2xl"
          >
            <Sparkles size={20} className="transition group-hover:rotate-12" />
            Tạo kế hoạch bài dạy tích hợp NLS
          </button>
        </div>
      </div>

      <SuggestionPanel />
    </section>
  );
}

function SuggestionPanel() {
  return (
    <div className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-indigo-50 md:p-7">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <BookOpen size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900">Gợi ý chủ đề Tiểu học</h2>
          <p className="text-sm text-slate-500">Một số ý tưởng tích hợp năng lực số theo môn/lớp.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {suggestions.map((item) => (
          <motion.article
            key={`${item.subject}-${item.grade}-${item.title}`}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-indigo-50/50 p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50"
          >
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">{item.subject}</span>
              <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">{item.grade}</span>
            </div>
            <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white/70 px-5 py-8 text-center text-sm text-slate-500">
      <p>
        NLS - TIỂU HỌC · Web app hỗ trợ giáo viên thiết kế kế hoạch bài dạy tích hợp năng lực số và AI.
      </p>
    </footer>
  );
}

export default function NlsTieuHocApp() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#eef2ff,transparent_34%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] text-slate-900">
      <Header />
      <Hero />
      <LessonSetup />
      <Footer />
    </main>
  );
}
