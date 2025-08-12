#!/bin/bash

# 🚀 Скрипт автоматической настройки Git + GitHub + Vercel
# Выполните этот скрипт в терминале из папки carnivore-books-website

echo "🚀 Настройка Git + GitHub + Vercel деплоя"
echo "========================================="

# Проверяем Git
echo "🔍 Проверяем Git..."
if ! command -v git &> /dev/null; then
    echo "❌ Git не установлен!"
    echo "📦 Установите Git: https://git-scm.com/download/mac"
    echo "🔄 После установки запустите скрипт снова"
    exit 1
fi

echo "✅ Git установлен: $(git --version)"

# Проверяем GitHub CLI (опционально)
if command -v gh &> /dev/null; then
    echo "✅ GitHub CLI найден: $(gh --version | head -1)"
    USE_GH_CLI=true
else
    echo "⚠️  GitHub CLI не установлен (установка опциональна)"
    echo "📦 Для автоматизации установите: brew install gh"
    USE_GH_CLI=false
fi

# Инициализируем Git репозиторий
echo ""
echo "📁 Инициализируем Git репозиторий..."
git init

# Создаем .gitignore если его нет
if [ ! -f ".gitignore" ]; then
    echo "📝 Создаем .gitignore..."
    cat > .gitignore << EOL
# Системные файлы
.DS_Store
Thumbs.db

# Логи и временные файлы
*.log
*.tmp
.env
.env.local

# Папки зависимостей
node_modules/
.npm
.pnpm-debug.log*

# Vercel
.vercel

# Редакторы
.vscode/
.idea/

# Backup файлы
*.backup
*.deleted
EOL
fi

# Настройка пользователя Git (если не настроен)
if [ -z "$(git config user.name)" ]; then
    echo "👤 Настраиваем пользователя Git..."
    read -p "Введите ваше имя для Git: " git_name
    read -p "Введите ваш email для Git: " git_email
    
    git config --global user.name "$git_name"
    git config --global user.email "$git_email"
    echo "✅ Пользователь настроен: $git_name <$git_email>"
fi

# Добавляем все файлы
echo "📦 Добавляем файлы в Git..."
git add .

# Первый коммит
echo "💾 Создаем первый коммит..."
git commit -m "🚀 Initial commit: Carnivore Books Website

- Professional landing page for Polly Olson's carnivore diet books
- 3 books with Amazon integration  
- Lead generation with free resources
- Modern responsive design
- Ready for Vercel deployment"

# Создаем главную ветку
git branch -M main

echo ""
echo "✅ Локальный Git репозиторий готов!"
echo ""
echo "📋 СЛЕДУЮЩИЕ ШАГИ:"
echo "==================="
echo "1. Создайте репозиторий на GitHub:"
echo "   🌐 Откройте: https://github.com/new"
echo "   📝 Название: carnivore-books-website"
echo "   🔓 Выберите: Public"
echo "   ❌ НЕ добавляйте README (уже есть)"
echo ""
echo "2. Подключите к GitHub:"
echo "   git remote add origin https://github.com/ВАШЕ_ИМЯ/carnivore-books-website.git"
echo "   git push -u origin main"
echo ""
echo "3. Настройте Vercel:"
echo "   🌐 Откройте: https://vercel.com"
echo "   🔗 Подключите GitHub репозиторий"
echo "   🚀 Автодеплой настроится автоматически!"
echo ""
echo "4. Для дальнейшей работы используйте:"
echo "   ./update.sh  # Обновление сайта"
echo ""

if [ "$USE_GH_CLI" = true ]; then
    echo "💡 БОНУС: Автоматическое создание GitHub репозитория"
    read -p "Создать GitHub репозиторий автоматически? (y/n): " create_repo
    
    if [ "$create_repo" = "y" ] || [ "$create_repo" = "Y" ]; then
        echo "🚀 Создаем GitHub репозиторий..."
        gh repo create carnivore-books-website --public --description "Professional landing page for carnivore diet books with Amazon integration" --push
        echo "✅ Репозиторий создан и код загружен!"
        echo "🌐 Ваш репозиторий: https://github.com/$(gh api user --jq .login)/carnivore-books-website"
    fi
fi

echo ""
echo "🎉 Настройка завершена!"
echo "📁 Папка подключена к Git"
echo "🔄 Готово к синхронизации с GitHub и Vercel"
