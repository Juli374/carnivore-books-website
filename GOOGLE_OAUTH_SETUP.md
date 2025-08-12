# 🔐 Настройка Google OAuth для сбора email

## 🎯 Что сделано

✅ **Добавлена настоящая Google OAuth авторизация**  
✅ **Интеграция с вашей папкой Google Drive**  
✅ **Сбор email адресов пользователей**  
✅ **Автоматическое перенаправление к ресурсам**  
✅ **Современный интерфейс с обработкой ошибок**

## 📋 ИНСТРУКЦИЯ ПО НАСТРОЙКЕ

### ШАГ 1: Создание Google Cloud Project

1. **Откройте [Google Cloud Console](https://console.cloud.google.com/)**

2. **Создайте новый проект:**
   - Нажмите "Select a project" → "New Project"
   - Название: `carnivore-books-oauth` 
   - Нажмите "Create"

3. **Включите необходимые API:**
   - Перейдите в "APIs & Services" → "Library"
   - Найдите и включите **"Google Identity"**
   - Найдите и включите **"Google Drive API"** (опционально)

### ШАГ 2: Настройка OAuth Consent Screen

1. **Перейдите в "OAuth consent screen"**

2. **Выберите "External" (для общего доступа)**

3. **Заполните обязательные поля:**
   - App name: `Carnivore Mastery Books`
   - User support email: `polly.olson.books@gmail.com`
   - Developer contact: `polly.olson.books@gmail.com`

4. **Добавьте домены (когда сайт будет опубликован):**
   - Authorized domains: `yourdomain.com`
   - Homepage: `https://yourdomain.com`
   - Privacy Policy: `https://yourdomain.com/privacy-policy.html`

### ШАГ 3: Создание OAuth 2.0 Client ID

1. **Перейдите в "Credentials"**

2. **Нажмите "Create Credentials" → "OAuth 2.0 Client ID"**

3. **Настройте:**
   - Application type: `Web application`
   - Name: `Carnivore Books Website`

4. **Authorized JavaScript origins:**
   ```
   http://localhost:8000
   https://yourusername.github.io
   https://yoursite.vercel.app
   https://yourdomain.com
   ```

5. **Authorized redirect URIs:**
   ```
   http://localhost:8000
   https://yourusername.github.io/carnivore-books-website
   https://yoursite.vercel.app
   https://yourdomain.com
   ```

6. **Сохраните Client ID** - он понадобится на следующем шаге!

### ШАГ 4: Обновление кода

Откройте файл `script.js` и замените:

```javascript
const GOOGLE_CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com';
```

На ваш реальный Client ID:

```javascript
const GOOGLE_CLIENT_ID = '1234567890-abcdefghijklmnop.apps.googleusercontent.com';
```

### ШАГ 5: Тестирование

1. **Локальное тестирование:**
   ```bash
   cd /Users/yuliiparfonov/carnivore-books-website
   python -m http.server 8000
   ```
   Откройте: http://localhost:8000

2. **Нажмите кнопку "Sign in with Google"**

3. **Если всё настроено правильно:**
   - Откроется окно Google OAuth
   - После авторизации появится диалог с ресурсами
   - Клик на кнопку откроет вашу папку Google Drive

## 🔗 ВАША ПАПКА GOOGLE DRIVE

**URL папки:** https://drive.google.com/drive/folders/1jAgtRAcBegYK3uk-YBiliLc0rGOTA-N3

**Что нужно добавить в папку:**
- 📅 **7-дневный план питания** (PDF или DOC)
- 🍽️ **Сборник рецептов** (10 рецептов)
- 📖 **Гайд для начинающих** (краткая версия книги)

**Настройки доступа:**
1. Откройте папку в Google Drive
2. Нажмите ПКМ → "Поделиться"  
3. Настройте: "Все, у кого есть ссылка, могут просматривать"
4. Скопируйте ссылку и убедитесь, что она работает в приватном окне

## 📧 ДОПОЛНИТЕЛЬНЫЕ ИНТЕГРАЦИИ

### EmailJS (автоматическая отправка email)

1. **Зарегистрируйтесь на [EmailJS](https://emailjs.com)**
2. **Создайте email template**
3. **Добавьте в HTML перед закрывающим `</body>`:**

```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
<script>
    // Настройка EmailJS
    window.EMAILJS_CONFIG = {
        publicKey: 'YOUR_PUBLIC_KEY',
        serviceId: 'YOUR_SERVICE_ID',
        templateId: 'YOUR_TEMPLATE_ID'
    };
    emailjs.init(window.EMAILJS_CONFIG.publicKey);
</script>
```

### Google Sheets (сбор данных)

1. **Создайте Google Sheets с колонками:**
   - Email, Name, Timestamp, Source

2. **Создайте Google Apps Script:**
   - Extensions → Apps Script
   - Добавьте код для обработки POST запросов

3. **Добавьте в HTML:**

```html
<script>
    // URL вашего Google Apps Script
    window.GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
</script>
```

## 🚀 РЕЗУЛЬТАТ

После настройки у вас будет:

✅ **Настоящая Google OAuth авторизация**  
✅ **Сбор email адресов пользователей**  
✅ **Автоматический доступ к ресурсам в Google Drive**  
✅ **Отслеживание конверсий и аналитика**  
✅ **Опциональная отправка welcome emails**  
✅ **Сохранение данных в Google Sheets**

## 🔧 TROUBLESHOOTING

**Ошибка: "Google API не загружен"**
- Проверьте подключение к интернету
- Убедитесь, что script.js загружается после Google APIs

**Ошибка: "Invalid Client ID"**
- Проверьте правильность Client ID в script.js
- Убедитесь, что домен добавлен в Authorized origins

**Ошибка: "Access blocked"**
- Проверьте настройки OAuth Consent Screen
- Убедитесь, что app не в режиме "Testing"

**Кнопка показывает "Настройка требуется"**
- Client ID не заменён в script.js
- Кликните для просмотра инструкций по настройке

## 🎯 ГОТОВО!

Теперь ваш сайт собирает email через настоящую Google авторизацию и автоматически даёт доступ к бесплатным ресурсам в Google Drive!

**Следующий шаг:** Добавьте файлы в Google Drive папку и протестируйте весь flow от авторизации до скачивания.
