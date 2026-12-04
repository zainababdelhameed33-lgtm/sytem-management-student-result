



class Student {
  #grades = [0, 0, 0];
  #attendance = 0;

  constructor(name, grades, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("يرجى إدخال اسم الطالب.");
    }

    this.name = name.trim();
    // استدعاء دوال الـ setter لتخزين القيم داخل #grades و #attendance
    this.setGrades(grades);
    this.setAttendance(attendance);
  }

  getGrades() {
    return this.#grades;
  }

  setGrades(value) {
    if (!Array.isArray(value) || value.length !== 3) {
      throw new Error("يرجى إدخال 3 درجات بشكل صحيح.");
    }

    for (const grade of value) {
      if (typeof grade !== "number" || Number.isNaN(grade) || grade < 0 || grade > 100) {
        throw new Error(`الرجاء إدخال درجات صحيحة بين 0 و 100 (القيمة: ${grade})`);
      }
    }

    this.#grades = value;
  }

  getAttendance() {
    return this.#attendance;
  }

  setAttendance(value) {
    if (typeof value !== "number" || Number.isNaN(value) || value < 0 || value > 100) {
      throw new Error(`الرجاء إدخال نسبة حضور صحيحة بين 0 و 100 (القيمة: ${value})`);
    }

    this.#attendance = value;
  }

  getAverage() {
    const sum = this.#grades[0] + this.#grades[1] + this.#grades[2];
    return sum / 3;
  }

  getGradeLetter(avg) {
    if (avg >= 90) return "A";
    if (avg >= 80) return "B";
    if (avg >= 70) return "C";
    if (avg >= 60) return "D";
    if (avg >= 50) return "E";
    return "F";
  }

  // ج. دالة النتيجة النهائية
  getFinalStatus() {
    const avg = this.getAverage();
    // شرطين باستخدام (&&): المتوسط 50 فأكثر، والحضور 75 فأكثر
    if (avg >= 50 && this.#attendance >= 75) {
      return "ناجح";
    } else {
      return "يحتاج مراجعة";
    }
  }
}

const studentList = [];

const inputStudent = document.getElementById("studentName");
const g1 = document.getElementById("grade1");
const g2 = document.getElementById("grade2");
const g3 = document.getElementById("grade3");
const att = document.getElementById("attendance");
const errorBox = document.getElementById("errorBox");
const studentBox = document.getElementById("studentBox");
const reportBox = document.getElementById("reportBox");

const addBtn = document.getElementById("addBtn");
const myBtn = document.getElementById("myBtn");

addBtn.onclick = function () {
  try {
    // التأكد من أن الحقول ليست فارغة قبل تحويلها لرقم
    if (g1.value === "" || g2.value === "" || g3.value === "" || att.value === "") {
      throw new Error("يرجى ملء جميع خانات الدرجات والحضور.");
    }

    const gradesArray = [Number(g1.value), Number(g2.value), Number(g3.value)];
    const attendanceValue = Number(att.value);

    const st1 = new Student(inputStudent.value, gradesArray, attendanceValue);
    studentList.push(st1);

    // إخفاء رسالة الخطأ السابقة إن وجدت
    errorBox.innerHTML = "";
    errorBox.style.backgroundColor = "transparent";

    inputStudent.value = "";
    g1.value = "";
    g2.value = "";
    g3.value = "";
    att.value = "";

    const grades = st1.getGrades();
    studentBox.style.backgroundColor = "green";
    studentBox.style.color = "white";
    studentBox.innerHTML = `
      تمت إضافة الطالب: <strong>${st1.name}</strong><br>
      الدرجات: الأولى (${grades[0]})، الثانية (${grades[1]})، الثالثة (${grades[2]})<br>
      المتوسط: ${st1.getAverage().toFixed(2)} | الحضور: ${st1.getAttendance()}%
    `;
  } catch (error) {
    errorBox.style.backgroundColor = "red";
    errorBox.style.color = "white";
    errorBox.innerHTML = `✖ ${error.message}`;
  }
};

myBtn.onclick = function () {
  let reportHTML = "<h3>تقرير الطلاب:</h3>";

  studentList.forEach((student) => {
    const avg = student.getAverage();
    const letter = student.getGradeLetter(avg);
    const status = student.getFinalStatus();

    reportHTML += `<p>الاسم: ${student.name} | المتوسط: ${avg.toFixed(2)} | التقدير: ${letter} | النتيجة: ${status}</p>`;
  });

  // 4. لجنة الرأفة (Array Methods)

  // أ. الاستخراج: استخراج الطلاب الذين تتراوح متوسطاتهم بين 40 و 49
  const strugglingStudents = studentList.filter((student) => {
    const avg = student.getAverage();
    return avg >= 40 && avg < 50;
  });

  // ب. المعالجة: استخدام map لإضافة 5 درجات رأفة كدعم لمتوسط هؤلاء الطلاب
  const compassionedStudents = strugglingStudents.map((student) => {
    const currentAvg = student.getAverage();
    return {
      name: student.name,
      originalAverage: currentAvg.toFixed(2),
      adjustedAverage: (currentAvg + 5).toFixed(2), // إضافة 5 درجات رأفة
      attendance: student.getAttendance(),
    };
  });

  // ج. التحليل: استخدام reduce لجمع المتوسطات الجديدة بعد التعديل
  const totalAdjustedAverages = compassionedStudents.reduce((acc, student) => {
    return acc + parseFloat(student.adjustedAverage);
  }, 0);

  // د. متوسط الرأفة (استخدام let بدلاً من const لإمكانية التعديل)
  let finalCompassionAverage = 0;
  if (compassionedStudents.length > 0) {
    finalCompassionAverage = totalAdjustedAverages / compassionedStudents.length;
  }


  const compassionNames = compassionedStudents
    .map((s) => `${s.name} (قبل: ${s.originalAverage} -> بعد: ${s.adjustedAverage})`)
    .join(" ، ");

  reportHTML += `
    <hr>
    <p><strong>متوسط درجات الطلاب المتعثرين بعد الرأفة:</strong> ${finalCompassionAverage.toFixed(2)} درجة</p>
    <p><strong>الطلاب المشمولون بالرأفة:</strong> ${compassionNames || "لا يوجد"}</p>
  `;

  reportBox.innerHTML = reportHTML;
};