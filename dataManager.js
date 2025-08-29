// دوال إدارة البيانات مع الخادم

// عنوان الخادم (يمكن تغييره حسب البيئة)
const SERVER_URL = 'http://localhost:3000';

// دالة لحفظ البيانات في الخادم
async function saveData(key, data) {
    try {
        const response = await fetch(`${SERVER_URL}/api/data/${key}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            console.log('تم حفظ البيانات بنجاح');
            return true;
        } else {
            console.error('خطأ في حفظ البيانات:', response.status, response.statusText);
            return false;
        }
    } catch (error) {
        console.error('خطأ في حفظ البيانات:', error);
        return false;
    }
}

// دالة لاسترجاع البيانات من الخادم
async function getData(key) {
    try {
        const response = await fetch(`${SERVER_URL}/api/data/${key}`);
        
        if (response.ok) {
            const data = await response.json();
            return data;
        } else if (response.status === 404) {
            console.log('البيانات غير موجودة');
            return null;
        } else {
            console.error('خطأ في استرجاع البيانات:', response.status, response.statusText);
            return null;
        }
    } catch (error) {
        console.error('خطأ في استرجاع البيانات:', error);
        return null;
    }
}

// دالة لحذف البيانات من الخادم
async function deleteData(key) {
    try {
        const response = await fetch(`${SERVER_URL}/api/data/${key}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            console.log('تم حذف البيانات بنجاح');
            return true;
        } else if (response.status === 404) {
            console.log('البيانات غير موجودة');
            return false;
        } else {
            console.error('خطأ في حذف البيانات:', response.status, response.statusText);
            return false;
        }
    } catch (error) {
        console.error('خطأ في حذف البيانات:', error);
        return false;
    }
}

// دالة لحذف جميع البيانات (لا يتم تنفيذها فعليًا لتجنب الحذف العرضي)
function clearAllData() {
    console.warn('دالة حذف جميع البيانات غير متوفرة في نسخة الخادم');
    return false;
}

// دالة للحصول على جميع المفاتيح من الخادم
async function getAllKeys() {
    try {
        const response = await fetch(`${SERVER_URL}/api/data`);
        
        if (response.ok) {
            const data = await response.json();
            return data.keys || [];
        } else {
            console.error('خطأ في الحصول على المفاتيح:', response.status, response.statusText);
            return [];
        }
    } catch (error) {
        console.error('خطأ في الحصول على المفاتيح:', error);
        return [];
    }
}