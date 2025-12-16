// 全局变量
let words = [];
let currentIndex = 0;
let currentCharacter = '';
let characterWordCount = 0;
let isDisplaying = false;

// DOM 元素
const wordDisplay = document.getElementById('wordDisplay');
const wordEnglish = document.getElementById('wordEnglish');
const wordChinese = document.getElementById('wordChinese');
const memoryTip = document.getElementById('memoryTip');
const character = document.getElementById('character');
const animatedBg = document.getElementById('animatedBg');

// 加载单词数据
async function loadWords() {
    try {
        const response = await fetch('words.json');
        if (!response.ok) {
            throw new Error('无法加载 words.json 文件');
        }
        words = await response.json();
        console.log(`成功加载 ${words.length} 个单词`);
        startLearning();
    } catch (error) {
        console.error('加载单词数据失败:', error);
        alert('无法加载单词数据，请确保 words.json 文件与 index.html 在同一目录下。');
    }
}

// 开始学习
function startLearning() {
    if (words.length === 0) {
        console.error('没有可用的单词');
        return;
    }

    // 显示第一个单词
    showNextWord();
}

// 显示下一个单词
function showNextWord() {
    if (isDisplaying) return;

    // 如果已经显示完所有单词，重新开始
    if (currentIndex >= words.length) {
        currentIndex = 0;
    }

    const word = words[currentIndex];

    // 检查是否需要切换场景（同一角色连续5-8个单词后切换）
    if (word.character !== currentCharacter || characterWordCount >= 8) {
        switchScene(word.character);
        currentCharacter = word.character;
        characterWordCount = 0;
    }

    characterWordCount++;

    // 显示单词
    displayWord(word);

    // 根据 display_style 决定停留时间
    const displayTime = getDisplayTime(word.display_style);

    // 定时显示下一个单词
    setTimeout(() => {
        hideWord(() => {
            currentIndex++;
            showNextWord();
        });
    }, displayTime);
}

// 显示单词
function displayWord(word) {
    isDisplaying = true;

    // 设置单词内容
    wordEnglish.textContent = word.word;
    wordChinese.textContent = word.meaning_cn;
    memoryTip.textContent = `💡 ${word.memory_tip}`;

    // 显示动画
    setTimeout(() => {
        wordDisplay.classList.add('show');
    }, 100);
}

// 隐藏单词
function hideWord(callback) {
    wordDisplay.classList.remove('show');
    setTimeout(() => {
        isDisplaying = false;
        if (callback) callback();
    }, 800);
}

// 切换场景
function switchScene(characterName) {
    // 移除旧的背景和角色样式
    animatedBg.className = 'animated-background moving';
    character.className = 'character';

    // 添加新的背景和角色样式
    switch (characterName) {
        case 'frieren':
            animatedBg.classList.add('bg-frieren');
            character.classList.add('character-frieren');
            break;
        case 'natsume':
            animatedBg.classList.add('bg-natsume');
            character.classList.add('character-natsume');
            break;
        case 'kimetsu':
            animatedBg.classList.add('bg-kimetsu');
            character.classList.add('character-kimetsu');
            break;
        default:
            animatedBg.classList.add('bg-natsume');
            character.classList.add('character-natsume');
    }
}

// 获取显示时间（毫秒）
function getDisplayTime(displayStyle) {
    switch (displayStyle) {
        case 'slow':
            return 4500; // 4.5 秒
        case 'fast':
            return 1750; // 1.75 秒
        case 'normal':
        default:
            return 3000; // 3 秒
    }
}

// 页面加载完成后开始
window.addEventListener('DOMContentLoaded', () => {
    console.log('高一英语高频单词 · 动画陪伴记忆工具已启动');
    loadWords();
});
