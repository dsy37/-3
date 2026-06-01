@echo off
chcp 65001 >nul
echo ========================================
echo    动漫推荐墙 - 一键部署到GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] 正在检查Git环境...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到Git！
    echo 请先安装Git：https://git-scm.com/download/win
    echo 安装时请勾选"Git from the command line"
    pause
    exit /b 1
)
echo [完成] Git环境正常
echo.

echo [2/5] 正在配置Git用户信息...
git config --global user.name "dsy37"
git config --global user.email "2983712902@qq.com"
echo [完成] Git配置完成
echo.

echo [3/5] 正在初始化Git仓库...
if not exist ".git" (
    git init
    git branch -M main
)
echo [完成] Git仓库就绪
echo.

echo [4/5] 正在添加所有文件...
git add .
echo [完成] 文件已添加
echo.

echo [5/5] 正在提交并推送到GitHub...
git commit -m "更新动漫推荐墙 - 完整15部动漫数据" --allow-empty
echo.

echo ========================================
echo 正在推送到GitHub...
echo 如果弹出登录窗口，请输入您的GitHub账号密码
echo ========================================
echo.

git remote remove origin >nul 2>&1
git remote add origin https://github.com/dsy37/-2.git
git push -u origin main --force

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo    部署成功！
    echo ========================================
    echo 您的网站将在1-2分钟后可访问：
    echo https://dsy37.github.io/-2/
    echo ========================================
) else (
    echo.
    echo ========================================
    echo    部署失败
    echo ========================================
    echo 可能的原因：
    echo 1. 网络问题 - 请检查网络连接
    echo 2. 认证失败 - 请确保GitHub账号密码正确
    echo 3. 仓库不存在 - 请确认仓库已创建
    echo.
    echo 建议使用GitHub Desktop：
    echo https://desktop.github.com/
    echo ========================================
)

pause