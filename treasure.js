// 互动式寻宝游戏 - 使用async/await实现
class TreasureHuntGame {
    constructor() {
        this.gameState = {
            currentStep: 0,
            inventory: [],
            health: 100,
            score: 0,
            playerName: ''
        };
        this.gameSteps = [];
        this.gameContainer = null;
    }

    // 初始化游戏
    async initGame() {
        this.gameContainer = document.getElementById('game-container');
        await this.showWelcomeScreen();
    }

    // 欢迎界面
    async showWelcomeScreen() {
        this.updateDisplay(`
            <div class="welcome-screen">
                <h1>🏴‍☠️ 神秘寻宝大冒险 🏴‍☠️</h1>
                <p>欢迎来到充满危险与机遇的寻宝世界！</p>
                <input type="text" id="player-name" placeholder="输入你的冒险者名字" maxlength="20">
                <button onclick="game.startAdventure()" class="start-btn">开始冒险</button>
            </div>
        `);
    }

    // 开始冒险
    async startAdventure() {
        const nameInput = document.getElementById('player-name');
        this.gameState.playerName = nameInput.value || '无名冒险者';
        
        this.updateDisplay(`
            <div class="story-intro">
                <h2>欢迎，${this.gameState.playerName}！</h2>
                <p>传说中的黄金宝藏隐藏在这片神秘的土地上...</p>
                <div class="loading">正在准备冒险...</div>
            </div>
        `);

        await this.delay(2000);
        await this.getInitialClue();
    }

    // 获取初始线索
    async getInitialClue() {
        this.updateDisplay(`
            <div class="game-step">
                <h3>📚 古老的图书馆</h3>
                <p>你走进了一座布满灰尘的古老图书馆...</p>
                <div class="loading">搜索线索中...</div>
            </div>
        `);

        await this.delay(2000);
        
        const clue = "在古老的图书馆里，你发现了一张神秘的羊皮纸，上面写着古老的文字...";
        this.gameState.score += 10;
        
        this.updateDisplay(`
            <div class="game-step">
                <h3>📜 发现线索！</h3>
                <p>${clue}</p>
                <div class="choices">
                    <button onclick="game.decodeScript('careful')" class="choice-btn">🔍 仔细研究文字</button>
                    <button onclick="game.decodeScript('quick')" class="choice-btn">⚡ 快速翻译</button>
                    <button onclick="game.askLibrarian()" class="choice-btn">👴 询问图书管理员</button>
                </div>
            </div>
        `);
    }

    // 询问图书管理员
    async askLibrarian() {
        this.updateDisplay(`
            <div class="game-step">
                <h3>👴 神秘的图书管理员</h3>
                <p>老管理员看了看羊皮纸，给了你一个神秘的放大镜...</p>
                <div class="loading">获得道具中...</div>
            </div>
        `);

        await this.delay(1500);
        this.gameState.inventory.push('神秘放大镜');
        this.gameState.score += 15;
        await this.decodeScript('librarian');
    }

    // 解码古老文字
    async decodeScript(method) {
        let success = true;
        let message = "";
        let damage = 0;

        switch(method) {
            case 'careful':
                message = "你仔细研究文字，成功解码！宝藏位于东方的神秘神庙中...";
                this.gameState.score += 20;
                break;
            case 'quick':
                const random = Math.random();
                if (random < 0.3) {
                    message = "匆忙翻译导致理解错误！你迷失了方向...";
                    damage = 20;
                    success = false;
                } else {
                    message = "幸运！快速翻译成功了！宝藏在神庙中...";
                    this.gameState.score += 10;
                }
                break;
            case 'librarian':
                message = "使用神秘放大镜，你发现了隐藏的文字！宝藏不仅在神庙，还有守护者的信息...";
                this.gameState.score += 25;
                this.gameState.inventory.push('守护者信息');
                break;
        }

        this.gameState.health -= damage;
        this.updateGameStats();

        this.updateDisplay(`
            <div class="game-step">
                <h3>${success ? '✅ 解码成功！' : '❌ 解码失败！'}</h3>
                <p>${message}</p>
                ${damage > 0 ? `<p class="damage">生命值 -${damage}</p>` : ''}
                <button onclick="game.searchTemple()" class="continue-btn">前往神庙</button>
            </div>
        `);
    }

    // 搜索神庙
    async searchTemple() {
        this.updateDisplay(`
            <div class="game-step">
                <h3>🏛️ 古老的神庙</h3>
                <p>你来到了一座被藤蔓覆盖的古老神庙...</p>
                <div class="choices">
                    <button onclick="game.enterTemple('front')" class="choice-btn">🚪 从正门进入</button>
                    <button onclick="game.enterTemple('side')" class="choice-btn">🕳️ 寻找侧门</button>
                    <button onclick="game.enterTemple('climb')" class="choice-btn">🧗 爬墙进入</button>
                </div>
            </div>
        `);
    }

    // 进入神庙
    async enterTemple(method) {
        let encounter = Math.random();
        let message = "";
        let damage = 0;
        let success = true;

        this.updateDisplay(`
            <div class="game-step">
                <h3>⚔️ 神庙探险</h3>
                <p>探索中...</p>
                <div class="loading">遭遇未知...</div>
            </div>
        `);

        await this.delay(2000);

        switch(method) {
            case 'front':
                if (encounter < 0.6) {
                    message = "糟糕！神庙守卫发现了你！";
                    damage = 30;
                    if (this.gameState.inventory.includes('守护者信息')) {
                        message += " 但是你展示了守护者信息，守卫让你通过了！";
                        damage = 0;
                        this.gameState.score += 30;
                    }
                } else {
                    message = "幸运！守卫正在睡觉，你悄悄溜了进去...";
                    this.gameState.score += 15;
                }
                break;
            case 'side':
                if (encounter < 0.3) {
                    message = "侧门有陷阱！你受了轻伤...";
                    damage = 15;
                } else {
                    message = "聪明的选择！你找到了一个隐秘的入口...";
                    this.gameState.score += 20;
                }
                break;
            case 'climb':
                if (encounter < 0.4) {
                    message = "爬墙时不小心摔了下来...";
                    damage = 25;
                } else {
                    message = "敏捷的身手！你从窗户成功潜入...";
                    this.gameState.score += 25;
                }
                break;
        }

        this.gameState.health -= damage;
        this.updateGameStats();

        if (this.gameState.health <= 0) {
            await this.gameOver();
            return;
        }

        this.updateDisplay(`
            <div class="game-step">
                <h3>🏛️ 神庙内部</h3>
                <p>${message}</p>
                ${damage > 0 ? `<p class="damage">生命值 -${damage}</p>` : ''}
                <p>你在神庙深处发现了一个发光的宝箱...</p>
                <button onclick="game.solvePuzzle()" class="continue-btn">解开宝箱谜题</button>
            </div>
        `);
    }

    // 解谜环节
    async solvePuzzle() {
        const puzzles = [
            {
                question: "古老的谜语：我有城市，但没有房屋；我有山脉，但没有树木；我有水，但没有鱼。我是什么？",
                options: ["地图", "画作", "镜子", "书籍"],
                correct: 0
            },
            {
                question: "数字密码：2, 4, 8, 16, ?",
                options: ["24", "32", "20", "28"],
                correct: 1
            },
            {
                question: "符号谜题：🌙 + ⭐ = 🌟，那么 🌟 - ⭐ = ?",
                options: ["🌙", "⭐", "🌟", "☀️"],
                correct: 0
            }
        ];

        const puzzle = puzzles[Math.floor(Math.random() * puzzles.length)];
        
        this.updateDisplay(`
            <div class="game-step">
                <h3>🧩 宝箱谜题</h3>
                <p>宝箱上刻着一个谜题：</p>
                <p class="puzzle-question">${puzzle.question}</p>
                <div class="choices">
                    ${puzzle.options.map((option, index) => 
                        `<button onclick="game.checkAnswer(${index}, ${puzzle.correct})" class="choice-btn">${option}</button>`
                    ).join('')}
                </div>
            </div>
        `);
    }

    // 检查答案
    async checkAnswer(selected, correct) {
        if (selected === correct) {
            this.gameState.score += 50;
            this.updateDisplay(`
                <div class="game-step">
                    <h3>✅ 答对了！</h3>
                    <p>宝箱缓缓打开，发出耀眼的光芒...</p>
                    <button onclick="game.openTreasureBox()" class="continue-btn">查看宝藏</button>
                </div>
            `);
        } else {
            this.gameState.health -= 10;
            this.updateGameStats();
            
            if (this.gameState.health <= 0) {
                await this.gameOver();
                return;
            }

            this.updateDisplay(`
                <div class="game-step">
                    <h3>❌ 答错了！</h3>
                    <p>宝箱发出警告的红光，你受到了轻微伤害...</p>
                    <p class="damage">生命值 -10</p>
                    <button onclick="game.solvePuzzle()" class="continue-btn">重新尝试</button>
                </div>
            `);
        }
    }

    // 打开宝箱
    async openTreasureBox() {
        this.updateDisplay(`
            <div class="game-step">
                <h3>💎 宝藏发现！</h3>
                <div class="loading">宝箱正在打开...</div>
            </div>
        `);

        await this.delay(3000);

        const treasures = [
            "闪闪发光的黄金币",
            "古老的魔法宝石",
            "传说中的神器",
            "珍贵的古董文物"
        ];

        const foundTreasure = treasures[Math.floor(Math.random() * treasures.length)];
        this.gameState.score += 100;
        
        this.updateDisplay(`
            <div class="victory-screen">
                <h2>🎉 恭喜 ${this.gameState.playerName}！</h2>
                <p>你成功找到了传说中的宝藏：<strong>${foundTreasure}</strong>！</p>
                <div class="final-stats">
                    <p>最终得分：${this.gameState.score}</p>
                    <p>剩余生命值：${this.gameState.health}</p>
                    <p>收集道具：${this.gameState.inventory.join(', ') || '无'}</p>
                </div>
                <button onclick="game.restartGame()" class="restart-btn">重新开始冒险</button>
            </div>
        `);
    }

    // 游戏结束
    async gameOver() {
        this.updateDisplay(`
            <div class="game-over-screen">
                <h2>💀 游戏结束</h2>
                <p>很遗憾，${this.gameState.playerName}，你在寻宝过程中失败了...</p>
                <p>最终得分：${this.gameState.score}</p>
                <button onclick="game.restartGame()" class="restart-btn">重新开始</button>
            </div>
        `);
    }

    // 重新开始游戏
    restartGame() {
        this.gameState = {
            currentStep: 0,
            inventory: [],
            health: 100,
            score: 0,
            playerName: ''
        };
        this.showWelcomeScreen();
    }

    // 更新显示
    updateDisplay(content) {
        if (this.gameContainer) {
            this.gameContainer.innerHTML = content;
        }
        this.updateGameStats();
    }

    // 更新游戏状态显示
    updateGameStats() {
        const statsContainer = document.getElementById('game-stats');
        if (statsContainer && this.gameState.playerName) {
            statsContainer.innerHTML = `
                <div class="stats">
                    <span>👤 ${this.gameState.playerName}</span>
                    <span>❤️ ${this.gameState.health}/100</span>
                    <span>⭐ ${this.gameState.score}</span>
                    <span>🎒 ${this.gameState.inventory.length}</span>
                </div>
            `;
        }
    }

    // 延迟函数
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// 创建游戏实例
const game = new TreasureHuntGame();