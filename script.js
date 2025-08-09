document.addEventListener('DOMContentLoaded', () => {
    // --- DOM要素の取得 ---
    const fortuneButton = document.getElementById('fortune-button');
    const birthdayInput = document.getElementById('birthday');
    const resultDiv = document.getElementById('result');
    const resultColorBox = document.getElementById('result-color-box');
    const resultColorName = document.getElementById('result-color-name');
    const resultColorCode = document.getElementById('result-color-code');
    const questionsContainer = document.getElementById('random-questions-container');

    // --- データ定義 ---
    const pinks = {
        energetic: [ // ワクワクした気分に (Vibrant & Energetic)
            { name: 'マゼンタ', code: '#FF00FF' }, { name: 'ホットピンク', code: '#FF69B4' }, { name: 'ディープピンク', code: '#FF1493' }, { name: 'フューシャ', code: '#FF00FF' }, { name: 'ショッキングピンク', code: '#FC0FC0' }, { name: 'ラズベリー', code: '#E30B5D' }, { name: 'ウルトラピンク', code: '#FF6FFF' }, { name: 'バービーピンク', code: '#DA1884' }, { name: 'メキシカンピンク', code: '#E4007C' }, { name: 'ルビー', code: '#E0115F' }
        ],
        calm: [ // 落ち着いた気分に (Soft & Calming)
            { name: 'ベビーピンク', code: '#F4C2C2' }, { name: 'ミスティローズ', code: '#FFE4E1' }, { name: 'ライトピンク', code: '#FFB6C1' }, { name: 'ピンクレース', code: '#FFDDF4' }, { name: 'コットンキャンディ', code: '#FFBCD9' }, { name: 'チェリーブロッサム', code: '#FFB7C5' }, { name: 'ペールピンク', code: '#FADADD' }, { name: 'クイーンピンク', code: '#E8CCD7' }, { name: 'シャンパンピンク', code: '#F6E1D3' }, { name: 'エンジェルピンク', code: '#F5D1D8' }
        ],
        focused: [ // 集中したい時に (Clear & Balanced)
            { name: 'ローズピンク', code: '#FF66CC' }, { name: 'サーモンピンク', code: '#FF91A4' }, { name: 'コーラルピンク', code: '#F88379' }, { name: 'カーネーションピンク', code: '#FFA6C9' }, { name: 'ティックルミーピンク', code: '#FC89AC' }, { name: 'オールドローズ', code: '#C08081' }, { name: 'マウントバッテンピンク', code: '#997A8D' }, { name: 'チェリーパイ', code: '#DE3163' }, { name: 'ローズクォーツ', code: '#F7CAC9' }, { name: 'ブラッシュピンク', code: '#FE828C' }
        ]
    };

    const questionPool = [
        {
            id: 'fashion',
            legend: '今日のファッションは？',
            options: [{ label: 'カジュアル', value: 1 }, { label: 'フェミニン', value: 2 }, { label: 'シンプル', value: 3 }]
        },
        {
            id: 'drink',
            legend: '今飲みたいものは？',
            options: [{ label: 'コーヒー/紅茶', value: 1 }, { label: 'ジュース', value: 2 }, { label: 'お水', value: 3 }]
        },
        {
            id: 'sweets',
            legend: '今食べたいスイーツは？',
            options: [{ label: 'ケーキ', value: 1 }, { label: 'チョコレート', value: 2 }, { label: 'フルーツ', value: 3 }]
        },
        {
            id: 'place',
            legend: '行きたい場所は？',
            options: [{ label: '自然', value: 1 }, { label: 'ショッピング', value: 2 }, { label: 'おうち', value: 3 }]
        },
        {
            id: 'weather',
            legend: '好きな天気は？',
            options: [{ label: '晴れ', value: 1 }, { label: '曇り', value: 2 }, { label: '雨', value: 3 }]
        }
    ];

    let displayedQuestions = [];

    // --- 関数定義 ---
    function setMaxDateForBirthday() {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const dd = String(today.getDate()).padStart(2, '0');
        const todayString = `${yyyy}-${mm}-${dd}`;
        birthdayInput.setAttribute('max', todayString);
    }

    function setupRandomQuestions() {
        const shuffled = [...questionPool].sort(() => 0.5 - Math.random());
        displayedQuestions = shuffled.slice(0, 2);

        let questionsHTML = '';
        displayedQuestions.forEach(q => {
            questionsHTML += `
                <div class="input-group">
                    <fieldset>
                        <legend>${q.legend}</legend>
                        <div class="radio-group">
            `;
            q.options.forEach((opt, index) => {
                const checked = index === 0 ? 'checked' : '';
                questionsHTML += `
                    <input type="radio" id="${q.id}${opt.value}" name="${q.id}" value="${opt.value}" ${checked}>
                    <label for="${q.id}${opt.value}">${opt.label}</label>
                `;
            });
            questionsHTML += `
                        </div>
                    </fieldset>
                </div>
            `;
        });
        questionsContainer.innerHTML = questionsHTML;
    }

    // --- イベントリスナー ---
    fortuneButton.addEventListener('click', () => {
        const birthdayValue = birthdayInput.value;
        if (!birthdayValue) {
            alert('生年月日を入力してください。');
            return;
        }

        const selectedMood = document.querySelector('input[name="mood"]:checked');

        let birthSum = 0;
        const birthStr = birthdayValue.replace(/-/g, '');
        for (let char of birthStr) {
            birthSum += parseInt(char, 10);
        }

        let bonusValue = 0;
        displayedQuestions.forEach(q => {
            const selectedOption = document.querySelector(`input[name="${q.id}"]:checked`);
            if (selectedOption) {
                bonusValue += parseInt(selectedOption.value, 10);
            }
        });

        const luckyNumber = birthSum + bonusValue;

        const moodCategoryKey = selectedMood.value;
        const pinkCategory = pinks[moodCategoryKey];
        const index = luckyNumber % pinkCategory.length;
        const luckyPink = pinkCategory[index];

        // --- 結果の表示 ---
        resultColorBox.style.backgroundColor = luckyPink.code;
        resultColorName.textContent = luckyPink.name;
        resultColorName.style.color = luckyPink.code;
        resultColorCode.textContent = luckyPink.code;
        resultDiv.classList.remove('hidden');
    });

    // --- 初期化処理 ---
    setMaxDateForBirthday();
    setupRandomQuestions();
});
