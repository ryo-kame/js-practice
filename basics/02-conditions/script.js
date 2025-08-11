// JavaScript 基礎講座 - 条件分岐のスクリプト

// 結果を表示するための関数
function displayResult(text) {
    const output = document.getElementById('output');
    output.innerHTML = `<h3>実行結果:</h3><pre>${text}</pre>`;
}

// 年齢判定機能
function checkAge() {
    const ageInput = document.getElementById('ageInput');
    const age = parseInt(ageInput.value);
    
    if (isNaN(age) || age < 0) {
        displayResult("正しい年齢を入力してください！");
        return;
    }
    
    let result = `入力された年齢: ${age}歳\n\n`;
    
    // 年齢による分類
    if (age < 13) {
        result += "分類: 子供\n";
        result += "メッセージ: たくさん遊んで学んでくださいね！";
    } else if (age < 18) {
        result += "分類: 中高生\n";
        result += "メッセージ: 勉強も遊びも大切な時期ですね！";
    } else if (age < 20) {
        result += "分類: 高校生・大学生\n";
        result += "メッセージ: もうすぐ成人ですね！";
    } else if (age < 65) {
        result += "分類: 成人\n";
        result += "メッセージ: 社会人として頑張ってください！";
    } else {
        result += "分類: シニア\n";
        result += "メッセージ: 人生経験豊富ですね！";
    }
    
    // 追加の判定
    if (age >= 18) {
        result += "\n\n✅ 成人です（選挙権があります）";
    } else {
        result += "\n\n❌ 未成年です";
    }
    
    if (age >= 20) {
        result += "\n✅ お酒・たばこが法的に認められています";
    }
    
    console.log("年齢判定結果:", result);
    displayResult(result);
}

// 成績判定機能
function gradeScore() {
    const scoreInput = document.getElementById('scoreInput');
    const score = parseInt(scoreInput.value);
    
    if (isNaN(score) || score < 0 || score > 100) {
        displayResult("0から100の間の点数を入力してください！");
        return;
    }
    
    let result = `テストの点数: ${score}点\n\n`;
    let grade, comment;
    
    // 成績の判定
    if (score >= 90) {
        grade = "A（優秀）";
        comment = "素晴らしい成績です！この調子で頑張ってください。";
    } else if (score >= 80) {
        grade = "B（良好）";
        comment = "とても良い成績です！少し頑張ればAランクです。";
    } else if (score >= 70) {
        grade = "C（普通）";
        comment = "まずまずの成績です。もう少し頑張りましょう。";
    } else if (score >= 60) {
        grade = "D（やや不足）";
        comment = "及第点ですが、もう少し勉強が必要です。";
    } else {
        grade = "F（不合格）";
        comment = "残念ながら不合格です。次回はもっと頑張りましょう！";
    }
    
    result += `成績: ${grade}\n`;
    result += `コメント: ${comment}\n\n`;
    
    // 合否判定
    if (score >= 60) {
        result += "✅ 合格です！";
    } else {
        result += "❌ 不合格です...";
    }
    
    console.log("成績判定結果:", result);
    displayResult(result);
}

// 天気による活動提案
function suggestActivity() {
    const weatherSelect = document.getElementById('weatherSelect');
    const weather = weatherSelect.value;
    
    if (!weather) {
        displayResult("天気を選択してください！");
        return;
    }
    
    let result = `今日の天気: ${weather}\n\n`;
    let activity, items;
    
    // switch文を使った活動提案
    switch (weather) {
        case "晴れ":
            activity = "外でのアクティビティがおすすめ！";
            items = [
                "公園で散歩",
                "ピクニック",
                "スポーツ",
                "サイクリング",
                "写真撮影"
            ];
            break;
        
        case "曇り":
            activity = "軽い外出活動が良いでしょう";
            items = [
                "ショッピング",
                "カフェ巡り",
                "美術館見学",
                "短時間の散歩",
                "友人との外食"
            ];
            break;
        
        case "雨":
            activity = "室内での活動がおすすめです";
            items = [
                "読書",
                "映画鑑賞",
                "料理",
                "ゲーム",
                "オンライン学習"
            ];
            break;
        
        case "雪":
            activity = "雪の日ならではの活動を楽しみましょう";
            items = [
                "雪だるま作り",
                "雪景色の写真撮影",
                "温かい室内でココア",
                "雪見風呂（可能であれば）",
                "冬のスポーツ"
            ];
            break;
        
        default:
            activity = "特別な活動提案はありません";
            items = ["天気を確認してください"];
    }
    
    result += `提案: ${activity}\n\n`;
    result += "おすすめ活動:\n";
    items.forEach((item, index) => {
        result += `${index + 1}. ${item}\n`;
    });
    
    console.log("活動提案結果:", result);
    displayResult(result);
}

// 比較演算子のデモンストレーション
function demonstrateComparisons() {
    console.log("=== 比較演算子のデモ ===");
    
    let a = 10;
    let b = 20;
    let c = "10";
    
    let result = `比較演算子の動作確認\n\n`;
    result += `変数の値:\n`;
    result += `a = ${a} (数値)\n`;
    result += `b = ${b} (数値)\n`;
    result += `c = "${c}" (文字列)\n\n`;
    
    result += `比較結果:\n`;
    result += `a === b: ${a === b} (${a}は${b}と厳密に等しい？)\n`;
    result += `a !== b: ${a !== b} (${a}は${b}と等しくない？)\n`;
    result += `a < b: ${a < b} (${a}は${b}より小さい？)\n`;
    result += `a > b: ${a > b} (${a}は${b}より大きい？)\n`;
    result += `a <= b: ${a <= b} (${a}は${b}以下？)\n`;
    result += `a >= b: ${a >= b} (${a}は${b}以上？)\n\n`;
    
    result += `型の違いに注意:\n`;
    result += `a == c: ${a == c} (型変換あり - 非推奨)\n`;
    result += `a === c: ${a === c} (厳密比較 - 推奨)\n`;
    
    console.log(result);
    displayResult(result);
}

// 論理演算子のデモンストレーション
function demonstrateLogical() {
    console.log("=== 論理演算子のデモ ===");
    
    let age = 25;
    let hasLicense = true;
    let hasExperience = false;
    let isWeekend = true;
    
    let result = `論理演算子の動作確認\n\n`;
    result += `変数の値:\n`;
    result += `age = ${age}\n`;
    result += `hasLicense = ${hasLicense}\n`;
    result += `hasExperience = ${hasExperience}\n`;
    result += `isWeekend = ${isWeekend}\n\n`;
    
    // AND演算子のデモ
    result += `AND演算子（&&）の例:\n`;
    let canDrive = age >= 18 && hasLicense;
    result += `運転可能？ (age >= 18 && hasLicense): ${canDrive}\n`;
    
    let canDriveTaxi = age >= 21 && hasLicense && hasExperience;
    result += `タクシー運転可能？ (age >= 21 && hasLicense && hasExperience): ${canDriveTaxi}\n\n`;
    
    // OR演算子のデモ
    result += `OR演算子（||）の例:\n`;
    let canRelax = isWeekend || age >= 65;
    result += `リラックスできる？ (isWeekend || age >= 65): ${canRelax}\n\n`;
    
    // NOT演算子のデモ
    result += `NOT演算子（!）の例:\n`;
    result += `免許を持っていない？ (!hasLicense): ${!hasLicense}\n`;
    result += `経験がない？ (!hasExperience): ${!hasExperience}\n`;
    result += `平日？ (!isWeekend): ${!isWeekend}\n`;
    
    console.log(result);
    displayResult(result);
}

// switch文のデモンストレーション
function demonstrateSwitch() {
    console.log("=== switch文のデモ ===");
    
    let result = `switch文の動作確認\n\n`;
    
    // 曜日判定のデモ
    let today = new Date();
    let dayNumber = today.getDay(); // 0:日曜日, 1:月曜日...
    let dayName;
    
    switch (dayNumber) {
        case 0:
            dayName = "日曜日";
            break;
        case 1:
            dayName = "月曜日";
            break;
        case 2:
            dayName = "火曜日";
            break;
        case 3:
            dayName = "水曜日";
            break;
        case 4:
            dayName = "木曜日";
            break;
        case 5:
            dayName = "金曜日";
            break;
        case 6:
            dayName = "土曜日";
            break;
        default:
            dayName = "不明";
    }
    
    result += `今日は${dayName}です（番号: ${dayNumber}）\n\n`;
    
    // 季節判定のデモ
    let month = today.getMonth() + 1; // getMonth()は0から始まるので+1
    let season;
    
    switch (month) {
        case 12:
        case 1:
        case 2:
            season = "冬";
            break;
        case 3:
        case 4:
        case 5:
            season = "春";
            break;
        case 6:
        case 7:
        case 8:
            season = "夏";
            break;
        case 9:
        case 10:
        case 11:
            season = "秋";
            break;
        default:
            season = "不明";
    }
    
    result += `現在は${month}月なので、季節は「${season}」です\n\n`;
    
    // グレード判定のデモ
    let testScores = [95, 87, 73, 68, 45];
    result += `テスト成績のグレード判定:\n`;
    
    testScores.forEach((score, index) => {
        let grade;
        let scoreRange = Math.floor(score / 10);
        
        switch (scoreRange) {
            case 10:
            case 9:
                grade = "A";
                break;
            case 8:
                grade = "B";
                break;
            case 7:
                grade = "C";
                break;
            case 6:
                grade = "D";
                break;
            default:
                grade = "F";
        }
        
        result += `テスト${index + 1}: ${score}点 → グレード${grade}\n`;
    });
    
    console.log(result);
    displayResult(result);
}

// ページ読み込み時のメッセージ
console.log("🔀 JavaScript基礎講座 - 条件分岐");
console.log("準備完了！様々な条件分岐を試してみましょう。");
console.log("入力フィールドに値を入れてボタンをクリックしてください！");