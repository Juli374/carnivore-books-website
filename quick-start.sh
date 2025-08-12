#!/bin/bash

# 🎯 Быстрый старт - запускаем всё одной командой
clear
echo "🥩 CARNIVORE BOOKS WEBSITE - ПРОФЕССИОНАЛЬНАЯ НАСТРОЙКА"
echo "======================================================="
echo ""
echo "🚀 Это настроит полный workflow разработки:"
echo "   📁 Локальная папка → 🌐 GitHub → 🚀 Vercel автодеплой"
echo ""
echo "📋 Что будет настроено:"
echo "   ✅ Git репозиторий"
echo "   ✅ Связь с GitHub"  
echo "   ✅ Автодеплой на Vercel"
echo "   ✅ Скрипт для обновлений"
echo ""
read -p "🤔 Продолжить настройку? (y/n): " confirm

if [ "$confirm" != "y" ] && [ "$confirm" != "Y" ]; then
    echo "❌ Настройка отменена"
    exit 0
fi

echo ""
echo "🎯 Запускаем автоматическую настройку..."

# Делаем скрипты исполняемыми
chmod +x demo.sh setup.sh update.sh quick-start.sh

# Запускаем основную настройку
./setup.sh

echo ""
echo "🎉 БЫСТРЫЙ СТАРТ ЗАВЕРШЕН!"
echo "=========================="
echo ""
echo "📋 ЧТО ДЕЛАТЬ ДАЛЬШЕ:"
echo ""
echo "1️⃣  Создайте GitHub репозиторий:"
echo "    🌐 https://github.com/new"
echo "    📝 Название: carnivore-books-website"
echo ""
echo "2️⃣  Подключите папку к GitHub:"
echo "    git remote add origin https://github.com/ВАШЕ_ИМЯ/carnivore-books-website.git"
echo "    git push -u origin main"
echo ""  
echo "3️⃣  Настройте Vercel:"
echo "    🌐 https://vercel.com"
echo "    🔗 Import Git Repository"
echo "    🚀 Deploy!"
echo ""
echo "4️⃣  Для обновлений используйте:"
echo "    ./update.sh"
echo ""
echo "📖 Подробная инструкция: cat PROFESSIONAL_SETUP.md"
echo ""
echo "🎯 Ваш профессиональный сайт будет готов через 5 минут!"
