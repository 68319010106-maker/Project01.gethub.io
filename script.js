const inputValue = document.getElementById('inputValue');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const resultValue = document.getElementById('resultValue');
const resultUnit = document.getElementById('resultUnit');

// อัตราการแปลงเมื่อเทียบกับ 1 เมตร (Meter)
const units = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.34
};

function convert() {
    const value = parseFloat(inputValue.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (isNaN(value)) {
        resultValue.innerText = "0";
        return;
    }

    // ขั้นตอน: แปลงจากหน่วยต้นทาง -> เมตร -> หน่วยปลายทาง
    const valueInMeters = value * units[from];
    const convertedValue = valueInMeters / units[to];

    // แสดงผลลัพธ์ (ทศนิยม 4 ตำแหน่ง และตัด 0 ที่ไม่จำเป็นออก)
    resultValue.innerText = Number(convertedValue.toFixed(4));
    resultUnit.innerText = to;
}

// ตรวจจับการเปลี่ยนแปลงของ Input และ Select
inputValue.addEventListener('input', convert);
fromUnit.addEventListener('change', convert);
toUnit.addEventListener('change', convert);

// เรียกใช้ฟังก์ชันครั้งแรกเมื่อโหลดหน้าเว็บ
convert();