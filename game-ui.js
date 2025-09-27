// 游戏UI控制脚本
class GameUI {
    constructor() {
        this.soundEnabled = true;
        this.isFullscreen = false;
        this.init();
    }

    init() {
        // 等待DOM加载完成
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
            this.initGame();
        });
    }

    setupEventListeners() {
        // 音效控制
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('click', () => this.toggleSound());
        }

        // 全屏控制
        const fullscreenToggle = document.getElementById('fullscreen-toggle');
        if (fullscreenToggle) {
            fullscreenToggle.addEventListener('click', () => this.toggleFullscreen());
        }

        // 帮助按钮
        const helpBtn = document.getElementById('help-btn');
        if (helpBtn) {
            helpBtn.addEventListener('click', () => this.showHelp());
        }

        // 模态框关闭
        const modal = document.getElementById('help-modal');
        const closeBtn = document.querySelector('.close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hideHelp());
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideHelp();
                }
            });
        }

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'Escape':
                    this.hideHelp();
                    break;
                case 'F11':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
                case 'h':
                case 'H':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        this.showHelp();
                    }
                    break;
            }
        });

        // 全屏状态变化监听
        document.addEventListener('fullscreenchange', () => {
            this.updateFullscreenButton();
        });
    }

    async initGame() {
        // 初始化游戏
        if (typeof game !== 'undefined') {
            await game.initGame();
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundToggle = document.getElementById('sound-toggle');
        
        if (soundToggle) {
            soundToggle.textContent = this.soundEnabled ? '🔊' : '🔇';
            soundToggle.title = this.soundEnabled ? '关闭音效' : '开启音效';
        }

        // 控制背景音乐
        const bgMusic = document.getElementById('background-music');
        if (bgMusic) {
            if (this.soundEnabled) {
                bgMusic.play().catch(() => {
                    // 自动播放可能被浏览器阻止
                });
            } else {
                bgMusic.pause();
            }
        }

        this.showNotification(this.soundEnabled ? '音效已开启' : '音效已关闭');
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {
                this.showNotification('无法进入全屏模式');
            });
        } else {
            document.exitFullscreen().catch(() => {
                this.showNotification('无法退出全屏模式');
            });
        }
    }

    updateFullscreenButton() {
        const fullscreenToggle = document.getElementById('fullscreen-toggle');
        if (fullscreenToggle) {
            this.isFullscreen = !!document.fullscreenElement;
            fullscreenToggle.textContent = this.isFullscreen ? '⛶' : '⛶';
            fullscreenToggle.title = this.isFullscreen ? '退出全屏' : '进入全屏';
        }
    }

    showHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    hideHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    showNotification(message, duration = 2000) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // 添加通知样式
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '25px',
            zIndex: '3000',
            fontSize: '14px',
            fontWeight: 'bold',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            animation: 'slideInRight 0.3s ease-out'
        });

        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // 自动移除通知
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 300);
        }, duration);
    }

    playClickSound() {
        if (this.soundEnabled) {
            const clickSound = document.getElementById('click-sound');
            if (clickSound) {
                clickSound.currentTime = 0;
                clickSound.play().catch(() => {
                    // 音效播放失败时静默处理
                });
            }
        }
    }

    // 添加按钮点击音效
    addClickSoundToButtons() {
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                this.playClickSound();
            });
        });
    }

    // 创建粒子效果
    createParticleEffect(x, y, color = '#ffd700') {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 2000;
            animation: particleFloat 1s ease-out forwards;
        `;

        // 添加粒子动画
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, -50px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(particleStyle);

        document.body.appendChild(particle);

        // 清理粒子
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            if (particleStyle.parentNode) {
                particleStyle.parentNode.removeChild(particleStyle);
            }
        }, 1000);
    }

    // 为按钮添加粒子效果
    addParticleEffectToButtons() {
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                const rect = e.target.getBoundingClientRect();
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                
                // 创建多个粒子
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        this.createParticleEffect(x, y);
                    }, i * 50);
                }
            }
        });
    }

    // 初始化所有UI效果
    initializeEffects() {
        this.addClickSoundToButtons();
        this.addParticleEffectToButtons();
    }
}

// 创建UI控制器实例
const gameUI = new GameUI();

// 页面加载完成后初始化效果
document.addEventListener('DOMContentLoaded', () => {
    gameUI.initializeEffects();
});

// 导出供其他脚本使用
window.gameUI = gameUI;