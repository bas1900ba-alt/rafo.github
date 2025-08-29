// ملف بسيط لاختبار الخادم
const fetch = require('node-fetch');

// عنوان الخادم
const SERVER_URL = 'http://localhost:3000';

// دالة لاختبار الخادم
async function testServer() {
  console.log('اختبار الخادم...');

  // بيانات الاختبار
  const testData = {
    name: 'أحمد العلي',
    rank: 'رقيب',
    shift: 'من 08:00 إلى 16:00',
    date: new Date().toISOString()
  };

  try {
    // اختبار حفظ البيانات
    console.log('\n1. اختبار حفظ البيانات...');
    const saveResponse = await fetch(`${SERVER_URL}/api/data/test-user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testData)
    });

    if (saveResponse.ok) {
      console.log('✓ تم حفظ البيانات بنجاح');
    } else {
      console.log('✗ فشل في حفظ البيانات:', saveResponse.status, saveResponse.statusText);
    }

    // اختبار استرجاع البيانات
    console.log('\n2. اختبار استرجاع البيانات...');
    const getResponse = await fetch(`${SERVER_URL}/api/data/test-user`);
    
    if (getResponse.ok) {
      const data = await getResponse.json();
      console.log('✓ تم استرجاع البيانات بنجاح:', data);
    } else {
      console.log('✗ فشل في استرجاع البيانات:', getResponse.status, getResponse.statusText);
    }

    // اختبار الحصول على جميع المفاتيح
    console.log('\n3. اختبار الحصول على جميع المفاتيح...');
    const keysResponse = await fetch(`${SERVER_URL}/api/data`);
    
    if (keysResponse.ok) {
      const data = await keysResponse.json();
      console.log('✓ تم الحصول على المفاتيح بنجاح:', data.keys);
    } else {
      console.log('✗ فشل في الحصول على المفاتيح:', keysResponse.status, keysResponse.statusText);
    }

    // اختبار حذف البيانات
    console.log('\n4. اختبار حذف البيانات...');
    const deleteResponse = await fetch(`${SERVER_URL}/api/data/test-user`, {
      method: 'DELETE'
    });
    
    if (deleteResponse.ok) {
      console.log('✓ تم حذف البيانات بنجاح');
    } else {
      console.log('✗ فشل في حذف البيانات:', deleteResponse.status, deleteResponse.statusText);
    }

    console.log('\nاكتمل اختبار الخادم!');
  } catch (error) {
    console.error('حدث خطأ أثناء اختبار الخادم:', error);
  }
}

// تشغيل الاختبار
testServer();