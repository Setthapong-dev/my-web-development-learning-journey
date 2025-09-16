const fs = require('fs');
const filePath = 'note.txt';

const content = 'วันนี้ฝนตกหนัก แต่เขียนโค้ดได้เยอะมากเลย!';

fs.writeFile(filePath, content, (err) => {
  if (err) {
    console.error('❌ เขียนไฟล์ไม่สำเร็จ:', err);
  } else {
    console.log('✅ เขียนบันทึกสำเร็จแล้ว!');
  }
});

fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('❌ อ่านไฟล์ไม่สำเร็จ:', err);
  } else {
    console.log('📄 เนื้อหาในไฟล์:', data);
  }
});