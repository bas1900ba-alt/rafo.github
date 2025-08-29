const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

// إنشاء تطبيق Express
const app = express();
const PORT = process.env.PORT || 3000;

// استخدام middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// التأكد من وجود مجلد data
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// دالة لحفظ البيانات في ملف JSON
function saveDataToFile(key, data) {
  const fileName = `${key}.json`;
  const filePath = path.join(dataDir, fileName);
  
  // إضافة الطابع الزمني للبيانات
  const dataWithTimestamp = {
    ...data,
    savedAt: new Date().toISOString()
  };
  
  try {
    fs.writeFileSync(filePath, JSON.stringify(dataWithTimestamp, null, 2));
    return true;
  } catch (error) {
    console.error('خطأ في حفظ البيانات:', error);
    return false;
  }
}

// دالة لاسترجاع البيانات من ملف JSON
function getDataFromFile(key) {
  const fileName = `${key}.json`;
  const filePath = path.join(dataDir, fileName);
  
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error('خطأ في استرجاع البيانات:', error);
    return null;
  }
}

// دالة لحذف ملف البيانات
function deleteDataFile(key) {
  const fileName = `${key}.json`;
  const filePath = path.join(dataDir, fileName);
  
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error('خطأ في حذف البيانات:', error);
    return false;
  }
}

// دالة للحصول على قائمة بجميع ملفات البيانات
function getAllDataFiles() {
  try {
    const files = fs.readdirSync(dataDir);
    return files.filter(file => file.endsWith('.json')).map(file => file.replace('.json', ''));
  } catch (error) {
    console.error('خطأ في الحصول على قائمة الملفات:', error);
    return [];
  }
}

// نقطة النهاية لحفظ البيانات - مفعلة
app.post('/api/data/:key', (req, res) => {
  const key = req.params.key;
  const data = req.body;

  if (!key) {
    return res.status(400).json({ error: 'المفتاح مطلوب' });
  }

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({ error: 'البيانات مطلوبة' });
  }

  if (saveDataToFile(key, data)) {
    res.status(201).json({
      message: 'تم حفظ البيانات بنجاح',
      key: key,
      savedAt: new Date().toISOString()
    });
  } else {
    res.status(500).json({ error: 'فشل في حفظ البيانات' });
  }
});

// نقطة النهاية لاسترجاع البيانات
app.get('/api/data/:key', (req, res) => {
  const key = req.params.key;
  
  if (!key) {
    return res.status(400).json({ error: 'المفتاح مطلوب' });
  }
  
  const data = getDataFromFile(key);
  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ error: 'البيانات غير موجودة' });
  }
});

// نقطة النهاية لحذف البيانات
app.delete('/api/data/:key', (req, res) => {
  const key = req.params.key;
  
  if (!key) {
    return res.status(400).json({ error: 'المفتاح مطلوب' });
  }
  
  if (deleteDataFile(key)) {
    res.json({ message: 'تم حذف البيانات بنجاح' });
  } else {
    res.status(404).json({ error: 'البيانات غير موجودة' });
  }
});

// نقطة النهاية للحصول على جميع المفاتيح
app.get('/api/data', (req, res) => {
  const keys = getAllDataFiles();
  res.json({ keys });
});

// نقطة النهاية الجذرية
app.get('/', (req, res) => {
  res.json({ 
    message: 'مرحباً بك في خادم بيانات RAFO',
    endpoints: {
      'POST /api/data/:key': 'حفظ البيانات',
      'GET /api/data/:key': 'استرجاع البيانات',
      'DELETE /api/data/:key': 'حذف البيانات',
      'GET /api/data': 'الحصول على جميع المفاتيح'
    }
  });
});

// بدء تشغيل الخادم
app.listen(PORT, () => {
  console.log(`الخادم يعمل على العنوان http://localhost:${PORT}`);
});