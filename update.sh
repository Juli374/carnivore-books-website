#!/bin/bash

# 🔄 Скрипт для обновления сайта
# Автоматически отправляет изменения в GitHub, которые затем деплоятся на Vercel

echo "🔄 Обновление Carnivore Books Website"
echo "====================================="

# Проверяем статус Git
if [ ! -d ".git" ]; then
    echo "❌ Это не Git репозиторий!"
    echo "🚀 Сначала запустите: ./setup.sh"
    exit 1
fi

# Показываем изменения
echo "📋 Проверяем изменения..."
git status

echo ""
read -p "📝 Введите описание изменений: " commit_message

if [ -z "$commit_message" ]; then
    commit_message="📝 Update website content"
fi

# Добавляем все изменения
echo "📦 Добавляем файлы..."
git add .

# Создаем коммит
echo "💾 Создаем коммит..."
git commit -m "$commit_message"

# Отправляем в GitHub
echo "🚀 Отправляем в GitHub..."
git push

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Изменения успешно отправлены!"
    echo "🌐 GitHub автоматически запустит деплой на Vercel"
    echo "⏱️  Сайт обновится в течение 1-2 минут"
    echo ""
    echo "🔗 Ссылки:"
    echo "   GitHub: https://github.com/$(git config remote.origin.url | sed 's/.*github.com[:/]//; s/.git$//')"
    echo "   Vercel: https://vercel.com/dashboard"
else
    echo "❌ Ошибка при отправке в GitHub"
    echo "💡 Проверьте подключение к интернету и права доступа"
fi
