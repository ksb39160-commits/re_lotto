class LottoGenerator {
    constructor() {
        this.generateBtn = document.getElementById('generateBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.copyAllBtn = document.getElementById('copyAllBtn');
        this.setCountSelect = document.getElementById('setCount');
        this.resultContainer = document.getElementById('resultContainer');
        this.lottoNumbers = document.getElementById('lottoNumbers');
        this.timestamp = document.getElementById('timestamp');
        
        this.init();
    }
    
    init() {
        this.generateBtn.addEventListener('click', () => this.generateNumbers());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.copyAllBtn.addEventListener('click', () => this.copyAllNumbers());
    }
    
    generateNumbers() {
        const setCount = parseInt(this.setCountSelect.value);
        const numbers = [];
        
        for (let i = 0; i < setCount; i++) {
            numbers.push(this.generateLottoSet(i + 1));
        }
        
        this.displayNumbers(numbers);
    }
    
    generateLottoSet(setNumber) {
        const numbers = new Set();
        
        while (numbers.size < 6) {
            const num = Math.floor(Math.random() * 45) + 1;
            numbers.add(num);
        }
        
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        
        // 보너스 번호: 6개 번호와 겹치지 않는 1~45 중 하나
        let bonusNum;
        do {
            bonusNum = Math.floor(Math.random() * 45) + 1;
        } while (numbers.has(bonusNum));
        
        return {
            setNumber: setNumber,
            numbers: sortedNumbers,
            bonusNumber: bonusNum
        };
    }
    
    displayNumbers(lottoSets) {
        this.lottoNumbers.innerHTML = '';
        
        lottoSets.forEach((lottoSet, index) => {
            const lottoSetDiv = document.createElement('div');
            lottoSetDiv.className = 'lotto-set';
            lottoSetDiv.style.animationDelay = `${index * 0.1}s`;
            
            const title = document.createElement('div');
            title.className = 'lotto-set-title';
            title.textContent = `세트 ${lottoSet.setNumber}`;
            
            const ballsContainer = document.createElement('div');
            ballsContainer.className = 'lotto-balls';
            
            lottoSet.numbers.forEach((num, ballIndex) => {
                const ball = document.createElement('div');
                ball.className = `ball ${this.getNumberColorClass(num)}`;
                ball.textContent = num;
                ball.style.setProperty('--delay', `${(index * 0.1) + (ballIndex * 0.05)}s`);
                ballsContainer.appendChild(ball);
            });
            
            lottoSetDiv.appendChild(title);
            lottoSetDiv.appendChild(ballsContainer);
            
            // 보너스 번호 표시
            const bonusSection = document.createElement('div');
            bonusSection.className = 'bonus-section';
            const bonusLabel = document.createElement('span');
            bonusLabel.className = 'bonus-label';
            bonusLabel.textContent = '보너스';
            const bonusBall = document.createElement('div');
            bonusBall.className = `ball ball-bonus ${this.getNumberColorClass(lottoSet.bonusNumber)}`;
            bonusBall.textContent = lottoSet.bonusNumber;
            bonusBall.style.setProperty('--delay', `${(index * 0.1) + 0.35}s`);
            bonusSection.appendChild(bonusLabel);
            bonusSection.appendChild(bonusBall);
            lottoSetDiv.appendChild(bonusSection);
            
            this.lottoNumbers.appendChild(lottoSetDiv);
        });
        
        // 타임스탬프 표시
        const now = new Date();
        this.timestamp.textContent = `생성 시간: ${now.toLocaleString('ko-KR')}`;
        
        this.resultContainer.classList.remove('hidden');
    }
    
    getNumberColorClass(num) {
        if (num <= 10) return 'ball-yellow';
        if (num <= 20) return 'ball-blue';
        if (num <= 30) return 'ball-red';
        if (num <= 40) return 'ball-green';
        return 'ball-gray';
    }
    
    copyAllNumbers() {
        const sets = document.querySelectorAll('.lotto-set');
        let text = '로또 번호입니다:\n\n';
        
        sets.forEach((set, index) => {
            const mainBalls = set.querySelectorAll('.lotto-balls .ball');
            const bonusBall = set.querySelector('.bonus-section .ball');
            const mainTexts = Array.from(mainBalls).map(ball => ball.textContent);
            const bonusText = bonusBall ? bonusBall.textContent : '';
            text += `세트 ${index + 1}: ${mainTexts.join(', ')} + 보너스 ${bonusText}\n`;
        });
        
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('모든 번호가 복사되었습니다!');
        }).catch(err => {
            console.error('복사 실패:', err);
            this.showNotification('복사에 실패했습니다.');
        });
    }
    
    reset() {
        this.resultContainer.classList.add('hidden');
        this.lottoNumbers.innerHTML = '';
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            animation: slideInRight 0.3s ease-out;
            z-index: 1000;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new LottoGenerator();
});