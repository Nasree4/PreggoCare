/**
 * PreggoCare - ACOG Clinical Gestational Age Calculator & Companion
 * JavaScript Application Core
 */

// --- Weekly Baby Fruit & Development Dataset (Weeks 1 to 40) ---
const BABY_WEEKLY_DATA = {
  1: { fruit: "ไข่ตกจิ๋ว", emoji: "✨", length: 0.1, weight: 0, desc: "ช่วงเริ่มต้นของการเตรียมความพร้อมของระบบสืบพันธุ์และการตกไข่" },
  2: { fruit: "เซลล์ปฏิสนธิ", emoji: "🔬", length: 0.2, weight: 0, desc: "การปฏิสนธิเกิดขึ้น ไข่และอสุจิรวมตัวเป็นตัวอ่อนขนาดจิ๋ว" },
  3: { fruit: "จุดตัวอ่อน", emoji: "🌱", length: 0.3, weight: 0.1, desc: "ตัวอ่อนกำลังเดินทางไปฝังตัวที่ผนังมดลูกอย่างปลอดภัย" },
  4: { fruit: "เมล็ดป็อปปี้", emoji: "🫐", length: 0.4, weight: 0.2, desc: "ตัวอ่อนฝังตัวสมบูรณ์ เริ่มสร้างถุงการตั้งครรภ์และรก" },
  5: { fruit: "เมล็ดงา", emoji: "🫘", length: 0.6, weight: 0.4, desc: "หัวใจดวงจิ๋วเริ่มพัฒนาและเริ่มมีการเต้นเป็นจังหวะแรก" },
  6: { fruit: "เมล็ดเลนทิล", emoji: "🫛", length: 0.8, weight: 0.8, desc: "โครงสร้างใบหน้า ตา หู และแขนขาเริ่มก่อตัวเป็นรูปร่าง" },
  7: { fruit: "บลูเบอร์รี", emoji: "🫐", length: 1.3, weight: 1.0, desc: "สมองพัฒนาอย่างรวดเร็ว ตับเริ่มสร้างเม็ดเลือดแดง" },
  8: { fruit: "สตรอว์เบอร์รี", emoji: "🍓", length: 1.6, weight: 1.5, desc: "เริ่มเห็นนิ้วมือและนิ้วเท้าแยกออกจากกัน อวัยวะสำคัญครบถ้วน" },
  9: { fruit: "องุ่นเขียว", emoji: "🍇", length: 2.3, weight: 2.0, desc: "หัวใจเต้นสมบูรณ์ขึ้น ข้อศอกและข้อมือเริ่มขยับได้เล็กน้อย" },
  10: { fruit: "ผลอินทผลัม", emoji: "🫐", length: 3.1, weight: 4.0, desc: "เปลี่ยนสถานะจากตัวอ่อนเป็นทารก (Fetus) อย่างเป็นทางการ" },
  11: { fruit: "มะเดื่อฝรั่ง", emoji: "🍈", length: 4.1, weight: 7.0, desc: "ทารกเริ่มยืดตัวออก ลิ้นและปุ่มรับรสเริ่มพัฒนา" },
  12: { fruit: "มะนาวแป้น", emoji: "🍋", length: 5.4, weight: 14.0, desc: "เล็บมือเล็บเท้าเริ่มสร้าง ไตเริ่มทำงานขับปัสสาวะ" },
  13: { fruit: "ลูกพีช", emoji: "🍑", length: 7.4, weight: 23.0, desc: "ลายนิ้วมือเฉพาะตัวเริ่มปรากฏ อวัยวะเพศเริ่มแยกเพศได้" },
  14: { fruit: "มะนาวเลมอน", emoji: "🍋", length: 8.7, weight: 43.0, desc: "เข้าสู่ไตรมาสที่ 2! ทารกเริ่มดูดนิ้วและทำสีหน้าได้" },
  15: { fruit: "แอปเปิ้ล", emoji: "🍎", length: 10.1, weight: 70.0, desc: "ผิวหนังยังคงบางใส สามารถรับรู้แสงสว่างภายนอกมดลูกได้" },
  16: { fruit: "อะโวคาโด", emoji: "🥑", length: 11.6, weight: 100.0, desc: "กล้ามเนื้อหลังแข็งแรงขึ้น ทารกสามารถตั้งศีรษะได้ตรงขึ้น" },
  17: { fruit: "หัวหอมใหญ่", emoji: "🧅", length: 13.0, weight: 140.0, desc: "กระดูกเริ่มแข็งตัวจากการสะสมแคลเซียม ไขมันใต้ผิวหนังเริ่มสะสม" },
  18: { fruit: "พริกหยวก", emoji: "🫑", length: 14.2, weight: 190.0, desc: "ระบบประสาทหูพัฒนา ทารกเริ่มได้ยินเสียงหัวใจและเสียงของคุณแม่" },
  19: { fruit: "มะเขือเทศเชอร์รี", emoji: "🍅", length: 15.3, weight: 240.0, desc: "สร้างไขหุ้มกาย (Vernix caseosa) เพื่อปกป้องผิวจากน้ำคร่ำ" },
  20: { fruit: "กล้วยหอม", emoji: "🍌", length: 25.6, weight: 300.0, desc: "ครึ่งทางของการตั้งครรภ์! คุณแม่เริ่มรู้สึกถึงการดิ้นตอดชัดเจน" },
  21: { fruit: "แครอท", emoji: "🥕", length: 26.7, weight: 360.0, desc: "ระบบย่อยอาหารพัฒนาขึ้น ทารกกลืนน้ำคร่ำฝึกการย่อย" },
  22: { fruit: "มะละกอจิ๋ว", emoji: "🥭", length: 27.8, weight: 430.0, desc: "ดวงตาพัฒนาสมบูรณ์แต่ยังคงปิดอยู่ คิ้วและขนตาเริ่มขึ้น" },
  23: { fruit: "มะม่วง", emoji: "🥭", length: 28.9, weight: 501.0, desc: "ปอดเริ่มสร้างสารลดแรงดันผิว ทารกฝึกการหายใจในน้ำคร่ำ" },
  24: { fruit: "ข้าวโพด", emoji: "🌽", length: 30.0, weight: 600.0, desc: "การได้ยินสมบูรณ์ขึ้น ตอบสนองต่อเสียงดนตรีและเสียงพูดได้ดี" },
  25: { fruit: "หัวไชเท้า", emoji: "สะกะ", emoji: "🥬", length: 34.6, weight: 660.0, desc: "ผิวหนังเริ่มหนาขึ้นและเปลี่ยนจากสีใสเป็นสีชมพูมีเลือดฝาด" },
  26: { fruit: "บวบหอม", emoji: "🥒", length: 35.6, weight: 760.0, desc: "ทารกลืมตาและหลับตาได้แล้ว ระบบประสาทตอบสนองไวขึ้น" },
  27: { fruit: "ดอกกะหล่ำ", emoji: "🥦", length: 36.6, weight: 875.0, desc: "สมองพัฒนาอย่างก้าวกระโดด มีแบบแผนการนอนหลับและตื่น" },
  28: { fruit: "มะเขือยาว", emoji: "🍆", length: 37.6, weight: 1000.0, desc: "เข้าสู่ไตรมาสที่ 3! ทารกเริ่มกลับศีรษะลงเตรียมพร้อม" },
  29: { fruit: "ฟักทองจิ๋ว", emoji: "🎃", length: 38.6, weight: 1150.0, desc: "กล้ามเนื้อและปอดพัฒนาอย่างต่อเนื่อง สะสมไขมันช่วยเพิ่มความอบอุ่น" },
  30: { fruit: "กะหล่ำปลี", emoji: "🥬", length: 39.9, weight: 1300.0, desc: "น้ำคร่ำเริ่มลดลงเนื่องจากขนาดตัวทารกใหญ่ขึ้นเต็มมดลูก" },
  31: { fruit: "มะพร้าวอ่อน", emoji: "🥥", length: 41.1, weight: 1500.0, desc: "ประสาทสัมผัสทั้ง 5 สมบูรณ์ ทารกสามารถหมุนศีรษะไปมาได้" },
  32: { fruit: "สควอช", emoji: "จินต", emoji: "🍈", length: 42.4, weight: 1700.0, desc: "เล็บยาวจนถึงปลายนิ้ว ร่างกายสมบูรณ์พร้อมสำหรับการลืมตาดูโลก" },
  33: { fruit: "สับปะรด", emoji: "🍍", length: 43.7, weight: 1900.0, desc: "ระบบภูมิคุ้มกันถูกส่งผ่านจากคุณแม่ไปยังทารกผ่านทางรก" },
  34: { fruit: "แคนตาลูป", emoji: "🍈", length: 45.0, weight: 2150.0, desc: "ระบบประสาทและปอดแข็งแรงมาก หากคลอดช่วงนี้มีโอกาสรอดสูงมาก" },
  35: { fruit: "ฟักทองหอม", emoji: "🎃", length: 46.2, weight: 2400.0, desc: "ทารกขยับตัวแรงขึ้น ผิวราบเรียบนุ่มนวลเนื่องจากไขมันใต้ผิวแน่น" },
  36: { fruit: "ผักกาดหอม", emoji: "🥬", length: 47.4, weight: 2600.0, desc: "การสะสมไขมันสมบูรณ์แบบ ทารกเอาศีรษะลงเข้าสู่ช่องอุ้งเชิงการ" },
  37: { fruit: "แตงไทย", emoji: "🍈", length: 48.6, weight: 2850.0, desc: "ถือว่าตั้งครรภ์ครบกำหนดระยะแรก (Early Term) อวัยวะทำงานสมบูรณ์" },
  38: { fruit: "ฟักทองญี่ปุ่น", emoji: "🎃", length: 49.8, weight: 3100.0, desc: "ทารกพร้อมคลอดตลอดเวลา กำลังขยับตัวลงต่ำและเตรียมลืมตาดูโลก" },
  39: { fruit: "แตงโมจิ๋ว", emoji: "🍉", length: 50.7, weight: 3300.0, desc: "รกและสายสะดือยังคงส่งอาหารและออกซิเจนอย่างสมบูรณ์" },
  40: { fruit: "แตงโมสมบูรณ์", emoji: "🍉", length: 51.2, weight: 3400.0, desc: "วันกำหนดคลอดครบ 40 สัปดาห์! ยินดีต้อนรับสมาชิกใหม่สู่ครอบครัว" }
};

// --- Clinical Medical Milestones Schedule ---
const MEDICAL_MILESTONES = [
  {
    id: "screening",
    title: "ตรวจคัดกรองโครโมโซม & ดาวน์ซินโดรม",
    icon: "🔬",
    startWeek: 11,
    endWeek: 13,
    endDayOffset: 6,
    desc: "เจาะเลือดแม่ (NIPT) หรือตรวจอัลตราซาวด์วัดความหนาต้นคอทารก (NT Scan)"
  },
  {
    id: "anomaly",
    title: "ตรวจอัลตราซาวด์สแกนอวัยวะอย่างละเอียด",
    icon: "👶",
    startWeek: 18,
    endWeek: 22,
    endDayOffset: 6,
    desc: "ตรวจโครงสร้างสมอง หัวใจ ใบหน้า แขนขา และอวัยวะภายในทารกอย่างครบถ้วน"
  },
  {
    id: "gct",
    title: "ตรวจคัดกรองเบาหวานขณะตั้งครรภ์ (GCT)",
    icon: "🩸",
    startWeek: 24,
    endWeek: 28,
    endDayOffset: 6,
    desc: "ดื่มน้ำตาลกลูโคสและเจาะเลือดเพื่อตรวจการตอบสนองของอินซูลิน"
  },
  {
    id: "tdap",
    title: "ฉีดวัคซีนคอตีก บาดทะยัก ไอบีเอส (Tdap)",
    icon: "💉",
    startWeek: 27,
    endWeek: 36,
    endDayOffset: 6,
    desc: "สร้างภูมิคุ้มกันส่งผ่านไปยังทารกเพื่อป้องกันโรคไอบีเอสหลังคลอด"
  },
  {
    id: "gbs",
    title: "ตรวจเชื้อแบคทีเรีย GBS ในช่องคลอด",
    icon: "🧫",
    startWeek: 35,
    endWeek: 37,
    endDayOffset: 6,
    desc: "เพาะเชื้อ Group B Streptococcus เพื่อป้องกันการติดเชื้อของทารกระหว่างคลอด"
  }
];

// --- State Management ---
const state = {
  mode: 'LMP', // 'LMP' or 'EDC'
  lmpDate: '', // YYYY-MM-DD
  edcDate: '', // YYYY-MM-DD
  cycleLength: 28, // 21 - 35
  weight: 55, // kg
  height: 160 // cm
};

// --- Helper Functions ---
function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDate(dateStr) {
  if (!dateStr) return new Date();
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateThaiShort(dateObj) {
  const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const d = dateObj.getDate();
  const m = thaiMonths[dateObj.getMonth()];
  const y = dateObj.getFullYear() + 543;
  return `${d} ${m} ${y}`;
}

function addDays(dateObj, days) {
  const result = new Date(dateObj);
  result.setDate(result.getDate() + days);
  return result;
}

function diffDays(dateA, dateB) {
  // Returns dateA - dateB in integer days
  const utc1 = Date.UTC(dateA.getFullYear(), dateA.getMonth(), dateA.getDate());
  const utc2 = Date.UTC(dateB.getFullYear(), dateB.getMonth(), dateB.getDate());
  return Math.floor((utc1 - utc2) / (1000 * 60 * 60 * 24));
}

// --- Calculation Core (Naegele's Rule Adjusted) ---
function calculateState() {
  const today = new Date();
  let lmp, edc;

  if (state.mode === 'LMP') {
    lmp = parseDate(state.lmpDate);
    // Adjusted Naegele's Rule: LMP + 280 days + (cycleLength - 28)
    const cycleAdjustment = state.cycleLength - 28;
    edc = addDays(lmp, 280 + cycleAdjustment);
    state.edcDate = formatDateISO(edc);
  } else {
    edc = parseDate(state.edcDate);
    // Reverse Naegele's Rule: EDC - 280 days - (cycleLength - 28)
    const cycleAdjustment = state.cycleLength - 28;
    lmp = addDays(edc, -(280 + cycleAdjustment));
    state.lmpDate = formatDateISO(lmp);
  }

  // Gestational Age in days from LMP
  const gaTotalDays = diffDays(today, lmp);
  const weeks = Math.floor(gaTotalDays / 7);
  const days = gaTotalDays % 7;

  // Countdown to delivery
  const daysRemaining = diffDays(edc, today);

  // Progress percentage (based on 280 days)
  const progressPercent = Math.min(100, Math.max(0, (gaTotalDays / 280) * 100));

  return {
    lmp,
    edc,
    gaTotalDays,
    weeks,
    days,
    daysRemaining,
    progressPercent
  };
}

// --- UI Render Function ---
function renderUI() {
  const calc = calculateState();
  
  // 1. Render Input Controls
  document.getElementById('lmpInput').value = state.lmpDate;
  document.getElementById('edcInput').value = state.edcDate;
  document.getElementById('cycleSlider').value = state.cycleLength;
  document.getElementById('cycleValDisplay').innerText = `${state.cycleLength} วัน`;

  // 2. Render Hero Dashboard
  // Clinical compact display as requested ("แบบย่อก็ได้"): 17w +1d
  const safeWeeks = Math.max(0, calc.weeks);
  const safeDays = Math.max(0, calc.days);
  document.getElementById('gaCompactDisplay').innerText = `${safeWeeks}w +${safeDays}d`;
  document.getElementById('gaSubtextDisplay').innerText = `(${safeWeeks} Weeks +${safeDays} Days)`;

  // Trimester Status
  const trimesterBadge = document.getElementById('trimesterBadge');
  if (calc.weeks < 14) {
    trimesterBadge.className = 'trimester-badge trimester-t1';
    trimesterBadge.innerHTML = '<span>🌱</span> ไตรมาสที่ 1 (T1: < 14 สัปดาห์)';
  } else if (calc.weeks < 28) {
    trimesterBadge.className = 'trimester-badge trimester-t2';
    trimesterBadge.innerHTML = '<span>🌸</span> ไตรมาสที่ 2 (T2: 14 - 27 สัปดาห์)';
  } else {
    trimesterBadge.className = 'trimester-badge trimester-t3';
    trimesterBadge.innerHTML = '<span>✨</span> ไตรมาสที่ 3 (T3: 28+ สัปดาห์)';
  }

  // Metrics Grid
  document.getElementById('metricEdcDisplay').innerText = formatDateThaiShort(calc.edc);
  document.getElementById('metricCountdownDisplay').innerText = calc.daysRemaining > 0 ? `${calc.daysRemaining} วัน` : 'ครบกำหนดคลอด';
  
  // Progress Bar
  document.getElementById('progressFill').style.width = `${calc.progressPercent.toFixed(1)}%`;
  document.getElementById('progressPercentDisplay').innerText = `${calc.progressPercent.toFixed(1)}%`;
  document.getElementById('progressWeekDisplay').innerText = `${safeWeeks}/40 สัปดาห์`;

  // 3. Module 1: Baby Size Fruit Comparison
  const currentWeekKey = Math.min(40, Math.max(1, safeWeeks > 0 ? safeWeeks : 1));
  const fruitData = BABY_WEEKLY_DATA[currentWeekKey] || BABY_WEEKLY_DATA[1];
  
  document.getElementById('fruitEmoji').innerText = fruitData.emoji;
  document.getElementById('fruitName').innerText = `สัปดาห์ที่ ${currentWeekKey}: ขนาดเท่า "${fruitData.fruit}"`;
  document.getElementById('fruitLength').innerText = `${fruitData.length} ซม.`;
  document.getElementById('fruitWeight').innerText = fruitData.weight >= 1000 ? `${(fruitData.weight/1000).toFixed(1)} กก.` : `${fruitData.weight} กรัม`;
  document.getElementById('fruitDesc').innerText = fruitData.desc;

  // 4. Module 2: Medical Milestones Timeline
  const milestoneTimeline = document.getElementById('milestoneTimeline');
  milestoneTimeline.innerHTML = '';

  MEDICAL_MILESTONES.forEach(m => {
    const startDate = addDays(calc.lmp, m.startWeek * 7);
    const endDate = addDays(calc.lmp, (m.endWeek * 7) + m.endDayOffset);
    
    const isCurrent = safeWeeks >= m.startWeek && safeWeeks <= m.endWeek;
    
    const item = document.createElement('div');
    item.className = `milestone-item ${isCurrent ? 'current' : ''}`;
    item.innerHTML = `
      <div class="milestone-icon">${m.icon}</div>
      <div class="milestone-content">
        <div class="milestone-title">${m.title}</div>
        <div class="milestone-week">สัปดาห์ที่ ${m.startWeek} - ${m.endWeek}</div>
        <div class="milestone-date-range">📅 ${formatDateThaiShort(startDate)} - ${formatDateThaiShort(endDate)}</div>
        <div class="milestone-desc">${m.desc}</div>
      </div>
    `;
    milestoneTimeline.appendChild(item);
  });

  // 5. Module 3: BMI & Weight Gain Tracker
  renderBMI();
}

function renderBMI() {
  const w = parseFloat(document.getElementById('weightInput').value) || 0;
  const h = parseFloat(document.getElementById('heightInput').value) || 0;

  if (w > 0 && h > 0) {
    const hMeter = h / 100;
    const bmi = (w / (hMeter * hMeter)).toFixed(1);
    document.getElementById('bmiValDisplay').innerText = bmi;

    const badge = document.getElementById('bmiCategoryBadge');
    const targetVal = document.getElementById('weightTargetVal');

    if (bmi < 18.5) {
      badge.className = 'bmi-category-badge';
      badge.style.background = '#e0f2fe'; badge.style.color = '#0369a1';
      badge.innerText = 'น้ำหนักต่ำกว่าเกณฑ์ (Underweight)';
      targetVal.innerText = '12.5 - 18.0 กิโลกรัม';
    } else if (bmi <= 24.9) {
      badge.className = 'bmi-category-badge';
      badge.style.background = '#dcfce7'; badge.style.color = '#15803d';
      badge.innerText = 'น้ำหนักตามเกณฑ์ปกติ (Normal)';
      targetVal.innerText = '11.5 - 16.0 กิโลกรัม';
    } else if (bmi <= 29.9) {
      badge.className = 'bmi-category-badge';
      badge.style.background = '#fef3c7'; badge.style.color = '#b45309';
      badge.innerText = 'น้ำหนักเกินเกณฑ์ (Overweight)';
      targetVal.innerText = '7.0 - 11.5 กิโลกรัม';
    } else {
      badge.className = 'bmi-category-badge';
      badge.style.background = '#fee2e2'; badge.style.color = '#b91c1c';
      badge.innerText = 'ภาวะโรคอ้วน (Obese)';
      targetVal.innerText = '5.0 - 9.0 กิโลกรัม';
    }
  }
}

// --- Event Listeners Initialization ---
function initEvents() {
  // Realtime header clock
  document.getElementById('todayDateDisplay').innerText = formatDateThaiShort(new Date());

  // Set initial default dates (LMP default: 14 weeks ago)
  const defaultLMP = addDays(new Date(), -98);
  state.lmpDate = formatDateISO(defaultLMP);
  
  const defaultEDC = addDays(defaultLMP, 280);
  state.edcDate = formatDateISO(defaultEDC);

  // Tab Switcher
  const tabLMP = document.getElementById('tabLMP');
  const tabEDC = document.getElementById('tabEDC');
  const groupLMP = document.getElementById('groupLMP');
  const groupEDC = document.getElementById('groupEDC');

  tabLMP.addEventListener('click', () => {
    state.mode = 'LMP';
    tabLMP.classList.add('active');
    tabEDC.classList.remove('active');
    groupLMP.style.display = 'block';
    groupEDC.style.display = 'none';
    renderUI();
  });

  tabEDC.addEventListener('click', () => {
    state.mode = 'EDC';
    tabEDC.classList.add('active');
    tabLMP.classList.remove('active');
    groupEDC.style.display = 'block';
    groupLMP.style.display = 'none';
    renderUI();
  });

  // Date Inputs
  document.getElementById('lmpInput').addEventListener('change', (e) => {
    if (e.target.value) {
      state.lmpDate = e.target.value;
      renderUI();
    }
  });

  document.getElementById('edcInput').addEventListener('change', (e) => {
    if (e.target.value) {
      state.edcDate = e.target.value;
      renderUI();
    }
  });

  // Cycle Slider
  document.getElementById('cycleSlider').addEventListener('input', (e) => {
    state.cycleLength = parseInt(e.target.value, 10);
    renderUI();
  });

  // BMI Inputs
  document.getElementById('weightInput').addEventListener('input', renderBMI);
  document.getElementById('heightInput').addEventListener('input', renderBMI);

  // Initial Render
  renderUI();
}

// Start app on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initEvents);
