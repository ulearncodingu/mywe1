// SCL-90 题目数据
const questions = [
    "头痛",
    "神经过敏，心中不踏实",
    "头脑中有不必要的想法或字句盘旋",
    "头昏或昏倒",
    "对异性的兴趣减退",
    "对旁人责备求全",
    "感到别人能控制您的思想",
    "责怪别人制造麻烦",
    "忘记性大",
    "担心自己的衣饰整齐及仪态的端正",
    "容易烦恼和激动",
    "胸痛",
    "害怕空旷的场所或街道",
    "感到自己的精力下降，活动减慢",
    "想结束自己的生命",
    "听到旁人听不到的声音",
    "发抖",
    "感到大多数人都不可信任",
    "胃口不好",
    "容易哭泣",
    "同异性相处时感到害羞不自在",
    "感到受骗，中了圈套或有人想抓住您",
    "无缘无故地突然感到害怕",
    "自己不能控制地大发脾气",
    "怕单独出门",
    "经常责怪自己",
    "腰痛",
    "感到难以完成任务",
    "感到孤独",
    "感到苦闷",
    "过分担忧",
    "对事物不感兴趣",
    "感到害怕",
    "我的感情容易受到伤害",
    "旁人能知道您的私下想法",
    "感到别人不理解您、不同情您",
    "感到人们对您不友好，不喜欢您",
    "做事必须做得很慢以保证做得正确",
    "心跳得很厉害",
    "恶心或胃部不舒服",
    "感到比不上他人",
    "肌肉酸痛",
    "感到有人在监视您、谈论您",
    "难以入睡",
    "做事必须反复检查",
    "难以做出决定",
    "怕乘电车、公共汽车、地铁或火车",
    "呼吸有困难",
    "一阵阵发冷或发热",
    "因为感到害怕而避开某些东西、场合或活动",
    "脑子变空了",
    "身体发麻或刺痛",
    "喉咙有梗塞感",
    "感到前途没有希望",
    "不能集中注意力",
    "感到身体的某一部分软弱无力",
    "感到紧张或容易紧张",
    "感到手或脚发重",
    "想到死亡的事",
    "吃得太多",
    "当别人看着您或谈论您时感到不自在",
    "有一些不属于您自己的想法",
    "有想打人或伤害他人的冲动",
    "醒得太早",
    "必须反复洗手、点数目或触摸某些东西",
    "睡得不稳不深",
    "有想摔坏或破坏东西的冲动",
    "有一些别人没有的想法或念头",
    "感到对别人神经过敏",
    "在商店或电影院等人多的地方感到不自在",
    "感到任何事情都很困难",
    "一阵阵恐惧或惊恐",
    "感到在公共场合吃东西很不舒服",
    "经常与人争论",
    "单独一人时神经很紧张",
    "别人对您的成绩没有做出恰当的评价",
    "即使和别人在一起也感到孤单",
    "感到坐立不安、心神不定",
    "感到自己没有什么价值",
    "感到熟悉的东西变成陌生或不像是真的",
    "大叫或摔东西",
    "害怕会在公共场合昏倒",
    "感到别人想占您的便宜",
    "为一些有关\"性\"的想法而很苦恼",
    "您认为应该因为自己的过错而受到惩罚",
    "感到要赶快把事情做完",
    "感到自己的身体有严重问题",
    "从未感到和其他人很亲近",
    "感到自己有罪",
    "感到自己的脑子有毛病"
];

// 因子分类（题目编号从0开始）
const factors = {
    "躯体化": [0, 11, 26, 39, 41, 47, 48, 51, 52, 57, 58],
    "强迫症状": [2, 9, 27, 31, 37, 44, 45, 54, 64, 74],
    "人际关系敏感": [5, 20, 33, 35, 36, 40, 60, 68, 75, 87],
    "抑郁": [4, 13, 14, 19, 28, 29, 53, 58, 76, 78, 88],
    "焦虑": [1, 16, 22, 32, 38, 49, 56, 71, 77, 85],
    "敌对": [6, 7, 23, 62, 66, 72, 80],
    "恐怖": [12, 24, 46, 49, 69, 72, 81],
    "偏执": [7, 17, 21, 34, 42, 67, 75, 82, 83],
    "精神病性": [6, 15, 34, 61, 67, 79, 89]
};

// 因子解释
const factorExplanations = {
    "躯体化": "主要反映身体上的不适症状，如头痛、胸痛、肌肉酸痛等身体表现。高分可能表明存在明显的身体不适或躯体化症状，即心理压力转化为身体症状表现出来。",
    "强迫症状": "主要指那些明知没有必要，但又无法摆脱的无意义的思想、冲动和行为。高分可能表明有明显的强迫观念或行为，如反复思考、反复检查等。",
    "人际关系敏感": "主要指某个人不自在与自卑感，特别是与其他人相比较时更加突出。高分可能表明在人际交往中存在明显的不适应感，自卑感或对他人评价过度敏感。",
    "抑郁": "主要反映抑郁情绪，包括对生活的兴趣减退、缺乏动力、感到孤独、苦闷、甚至有自杀念头等。高分可能表明存在明显的抑郁倾向或抑郁状态。",
    "焦虑": "主要反映焦虑情绪，包括神经过敏、紧张、害怕、发抖等。高分可能表明存在明显的焦虑情绪或焦虑状态，表现为过度担忧和紧张不安。",
    "敌对": "主要从思维、情感及行为三方面来反映敌对表现，包括容易愤怒、冲动、有想打人或伤害他人的冲动等。高分可能表明存在明显的敌对情绪或攻击性行为倾向。",
    "恐怖": "主要反映对某些特定环境或事物的恐惧，如害怕空旷的场所、怕乘公共交通工具等。高分可能表明存在明显的恐怖症状或特定恐惧症。",
    "偏执": "主要指猜疑和关系妄想等，包括感到别人不可信任、感到有人在监视、谈论您等。高分可能表明存在明显的偏执观念，对他人持怀疑态度。",
    "精神病性": "主要反映一些精神病性症状，如听到别人听不到的声音、感到别人能控制您的思想、有一些别人没有的想法等。高分可能表明存在某些精神病性症状，需要专业评估。"
};

// 睡眠饮食因子（额外因子）
const sleepEatingFactor = {
    "睡眠饮食": [43, 59, 63, 65]
};

// 全局变量
let currentQuestion = 0;
let answers = {};

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否通过分享链接访问
    checkShareLink();
    initializeApp();
});

function checkShareLink() {
    const urlParams = new URLSearchParams(window.location.search);
    const testId = urlParams.get('test');
    
    if (testId) {
        // 通过分享链接访问，可以在这里添加统计或特殊处理
        console.log('通过分享链接访问，测试ID:', testId);
        
        // 可以在页面上显示一个小提示
        const header = document.querySelector('.start-screen .header');
        if (header) {
            const shareNotice = document.createElement('div');
            shareNotice.style.cssText = `
                background: #e3f2fd;
                color: #1976d2;
                padding: 10px 15px;
                border-radius: 8px;
                margin-bottom: 20px;
                font-size: 0.9em;
                text-align: center;
            `;
            shareNotice.textContent = '您正在通过分享链接访问此测试';
            header.appendChild(shareNotice);
        }
    }
}

function initializeApp() {
    const startBtn = document.getElementById('start-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const restartBtn = document.getElementById('restart-btn');

    if (startBtn) {
        startBtn.addEventListener('click', startTest);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', previousQuestion);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', submitTest);
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', restartTest);
    }

    // 选项点击事件
    document.addEventListener('change', function(e) {
        if (e.target.name === 'current-answer') {
            handleAnswerChange(parseInt(e.target.value));
        }
    });
}

function startTest() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('test-screen').style.display = 'flex';
    
    currentQuestion = 0;
    answers = {};
    
    showQuestion(currentQuestion);
    updateProgress();
    updateNavigationButtons();
}

function showQuestion(questionIndex) {
    const questionNumber = document.getElementById('question-number');
    const questionText = document.getElementById('question-text');
    
    if (questionNumber) {
        questionNumber.textContent = `第${questionIndex + 1}题`;
    }
    
    if (questionText) {
        questionText.textContent = questions[questionIndex];
    }
    
    // 清除之前的选择
    const radioButtons = document.querySelectorAll('input[name="current-answer"]');
    radioButtons.forEach(radio => {
        radio.checked = false;
    });
    
    // 如果之前有答案，恢复选择
    if (answers[questionIndex]) {
        const selectedRadio = document.querySelector(`input[name="current-answer"][value="${answers[questionIndex]}"]`);
        if (selectedRadio) {
            selectedRadio.checked = true;
        }
    }
    
    updateProgress();
    updateNavigationButtons();
}

function handleAnswerChange(value) {
    answers[currentQuestion] = value;
    updateNavigationButtons();
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    }
}

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    
    if (progressText) {
        progressText.textContent = `${currentQuestion + 1} / ${questions.length}`;
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // 上一题按钮
    if (prevBtn) {
        prevBtn.disabled = currentQuestion === 0;
    }
    
    // 下一题和提交按钮
    const hasAnswer = answers[currentQuestion] !== undefined;
    const isLastQuestion = currentQuestion === questions.length - 1;
    const allAnswered = Object.keys(answers).length === questions.length;
    
    if (nextBtn && submitBtn) {
        if (isLastQuestion) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'block';
            submitBtn.disabled = !allAnswered;
        } else {
            nextBtn.style.display = 'block';
            submitBtn.style.display = 'none';
            nextBtn.disabled = !hasAnswer;
        }
    }
}

function submitTest() {
    if (Object.keys(answers).length !== questions.length) {
        alert('请完成所有题目后再提交！');
        return;
    }
    
    calculateResults();
    showResults();
}

function calculateResults() {
    const results = {};
    
    // 计算各因子得分
    Object.keys(factors).forEach(factorName => {
        const factorQuestions = factors[factorName];
        let totalScore = 0;
        let validQuestions = 0;
        
        factorQuestions.forEach(questionIndex => {
            if (answers[questionIndex] !== undefined) {
                totalScore += answers[questionIndex];
                validQuestions++;
            }
        });
        
        results[factorName] = {
            total: totalScore,
            average: validQuestions > 0 ? (totalScore / validQuestions) : 0,
            level: getFactorLevel(totalScore / validQuestions)
        };
    });
    
    // 计算睡眠饮食因子
    const sleepEatingQuestions = sleepEatingFactor["睡眠饮食"];
    let sleepEatingTotal = 0;
    let sleepEatingValid = 0;
    
    sleepEatingQuestions.forEach(questionIndex => {
        if (answers[questionIndex] !== undefined) {
            sleepEatingTotal += answers[questionIndex];
            sleepEatingValid++;
        }
    });
    
    results["睡眠饮食"] = {
        total: sleepEatingTotal,
        average: sleepEatingValid > 0 ? (sleepEatingTotal / sleepEatingValid) : 0,
        level: getFactorLevel(sleepEatingTotal / sleepEatingValid)
    };
    
    // 计算总分和其他指标
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const positiveItems = Object.values(answers).filter(score => score >= 2).length;
    const averageScore = totalScore / questions.length;
    
    results.summary = {
        totalScore: totalScore,
        averageScore: averageScore,
        positiveItems: positiveItems
    };
    
    window.testResults = results;
}

function getFactorLevel(average) {
    if (average < 2.0) return 'good';
    if (average < 3.0) return 'light';
    if (average < 4.0) return 'medium';
    return 'severe';
}

function getLevelText(level) {
    const levelTexts = {
        'good': '轻微',
        'light': '轻微',
        'medium': '中度',
        'severe': '重度'
    };
    return levelTexts[level] || '轻微';
}

function showResults() {
    document.getElementById('test-screen').style.display = 'none';
    document.getElementById('results-screen').style.display = 'block';
    
    const results = window.testResults;
    
    // 显示总分
    const totalScoreElement = document.getElementById('total-score');
    const averageScoreElement = document.getElementById('average-score');
    
    if (totalScoreElement) {
        totalScoreElement.textContent = results.summary.totalScore;
    }
    
    if (averageScoreElement) {
        averageScoreElement.textContent = results.summary.averageScore.toFixed(2);
    }
    
    // 显示因子表格
    displayFactorsTable();
    
    // 显示因子解释
    displayFactorExplanations();
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

function displayFactorsTable() {
    const factorsTable = document.getElementById('factors-table');
    if (!factorsTable) return;
    
    const results = window.testResults;
    let html = '';
    
    // 表头
    html += `
        <div class="factor-row" style="background: #f8f9fa; font-weight: 600;">
            <div class="factor-name">因子名称</div>
            <div class="factor-scores">
                <div class="factor-score">总分</div>
                <div class="factor-average">平均分</div>
                <div class="factor-level">测试情况</div>
            </div>
        </div>
    `;
    
    // 各因子数据
    Object.keys(factors).forEach(factorName => {
        const factor = results[factorName];
        const levelClass = `level-${factor.level}`;
        const levelText = getLevelText(factor.level);
        
        html += `
            <div class="factor-row">
                <div class="factor-name">${factorName}</div>
                <div class="factor-scores">
                    <div class="factor-score">${factor.total}</div>
                    <div class="factor-average">${factor.average.toFixed(2)}</div>
                    <div class="factor-level ${levelClass}">${levelText}</div>
                </div>
            </div>
        `;
    });
    
    // 睡眠饮食因子
    const sleepEating = results["睡眠饮食"];
    const sleepLevelClass = `level-${sleepEating.level}`;
    const sleepLevelText = getLevelText(sleepEating.level);
    
    html += `
        <div class="factor-row">
            <div class="factor-name">睡眠饮食</div>
            <div class="factor-scores">
                <div class="factor-score">${sleepEating.total}</div>
                <div class="factor-average">${sleepEating.average.toFixed(2)}</div>
                <div class="factor-level ${sleepLevelClass}">${sleepLevelText}</div>
            </div>
        </div>
    `;
    
    factorsTable.innerHTML = html;
}

function displayFactorExplanations() {
    const explanationsContainer = document.getElementById('factor-explanations');
    if (!explanationsContainer) return;
    
    const results = window.testResults;
    let html = '<h3>因子解释说明</h3>';
    
    // 显示所有因子的解释
    Object.keys(factors).forEach(factorName => {
        const factor = results[factorName];
        const levelClass = `level-${factor.level}`;
        const levelText = getLevelText(factor.level);
        
        html += `
            <div class="factor-explanation">
                <div class="explanation-header">
                    <div class="explanation-title">${factorName}</div>
                    <div class="factor-level ${levelClass}">${levelText}</div>
                </div>
                <div class="explanation-content">
                    ${factorExplanations[factorName]}
                </div>
            </div>
        `;
    });
    
    // 睡眠饮食因子解释
    const sleepEating = results["睡眠饮食"];
    const sleepLevelClass = `level-${sleepEating.level}`;
    const sleepLevelText = getLevelText(sleepEating.level);
    
    html += `
        <div class="factor-explanation">
            <div class="explanation-header">
                <div class="explanation-title">睡眠饮食</div>
                <div class="factor-level ${sleepLevelClass}">${sleepLevelText}</div>
            </div>
            <div class="explanation-content">
                主要反映睡眠和饮食方面的问题，如睡不好、难以入睡、睡得不稳不深、吃得太多等。高分可能表明存在明显的睡眠或饮食障碍，这往往是心理压力的重要表现。
            </div>
        </div>
    `;
    
    explanationsContainer.innerHTML = html;
}

function restartTest() {
    if (confirm('确定要重新开始测试吗？所有答案将被清除。')) {
        currentQuestion = 0;
        answers = {};
        
        document.getElementById('results-screen').style.display = 'none';
        document.getElementById('start-screen').style.display = 'block';
        
        window.scrollTo(0, 0);
    }
}

// 防止页面刷新时丢失数据
window.addEventListener('beforeunload', function(e) {
    if (Object.keys(answers).length > 0 && Object.keys(answers).length < questions.length) {
        e.preventDefault();
        e.returnValue = '您的测试进度将会丢失，确定要离开吗？';
    }
});