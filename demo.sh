#!/bin/bash

# 🚀 Демо запуск сайта с Google OAuth интеграцией

echo "🥩 CARNIVORE BOOKS WEBSITE - DEMO ЗАПУСК"
echo "========================================"
echo ""
echo "📋 Что включено в эту версию:"
echo "   ✅ Настоящая Google OAuth интеграция"
echo "   ✅ Прямые ссылки на Google Drive папку"
echo "   ✅ Сбор email адресов пользователей"
echo "   ✅ Современный responsive дизайн"
echo "   ✅ Интеграция с Amazon для покупки книг"
echo ""
echo "🔐 Статус Google OAuth:"
if grep -q "YOUR_CLIENT_ID" script.js; then
    echo "   ⚠️  Требуется настройка (показывает инструкции)"
    echo "   📖 Читайте: GOOGLE_OAUTH_SETUP.md"
else
    echo "   ✅ Настроен и готов к работе"
fi
echo ""
echo "🌐 Google Drive папка с ресурсами:"
echo "   https://drive.google.com/drive/folders/1jAgtRAcBegYK3uk-YBiliLc0rGOTA-N3"
echo ""
echo "🚀 Запускаем локальный сервер..."

# Проверяем доступность портов
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo "   ⚠️  Порт 8000 занят, пробуем 8080..."
    PORT=8080
else
    PORT=8000
fi

# Запускаем сервер
if command -v python3 &> /dev/null; then
    echo "   ✅ Запуск на http://localhost:$PORT"
    echo ""
    echo "🎯 ИНСТРУКЦИЯ:"
    echo "   1. Откройте браузер на http://localhost:$PORT"
    echo "   2. Нажмите 'Sign in with Google'"
    echo "   3. Если OAuth настроен - авторизуйтесь"
    echo "   4. Если нет - увидите инструкции по настройке"
    echo ""
    echo "🛑 Для остановки: Ctrl+C"
    echo ""
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    echo "   ✅ Запуск на http://localhost:$PORT"
    echo ""
    echo "🎯 ИНСТРУКЦИЯ:"
    echo "   1. Откройте браузер на http://localhost:$PORT"
    echo "   2. Нажмите 'Sign in with Google'"
    echo "   3. Если OAuth настроен - авторизуйтесь"
    echo "   4. Если нет - увидите инструкции по настройке"
    echo ""
    echo "🛑 Для остановки: Ctrl+C"
    echo ""
    python -m SimpleHTTPServer $PORT
else
    echo "   ❌ Python не найден!"
    echo "   💡 Установите Python или используйте другой веб-сервер"
    echo ""
    echo "   Альтернативы:"
    echo "   - npx serve . -p $PORT"
    echo "   - php -S localhost:$PORT"
    echo "   - live-server --port=$PORT"
fi
