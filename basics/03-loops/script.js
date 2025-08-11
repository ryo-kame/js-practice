// JavaScript 基礎講座 - ループ処理のスクリプト

// 結果を表示するための関数
function displayResult(text) {
    const output = document.getElementById('output');
    output.innerHTML = `<h3>実行結果:</h3><pre>${text}</pre>`;
}

// シンプルなfor文のデモ
function simpleForLoop() {
    const countInput = document.getElementById('countInput');
    const count = parseInt(countInput.value);
    
    if (isNaN(count) || count < 1 || count > 20) {
        displayResult("1から20の間の数字を入力してください！");
        return;
    }
    
    let result = `for文で${count}回繰り返し:\n\n`;
    
    console.log("=== for文のデモ ===");
    
    for (let i = 1; i <= count; i++) {
        let message = `${i}回目の処理`;
        console.log(message);
        result += message + "\n";
        
        // 特別なメッセージを追加
        if (i === 1) {
            result += "  → 最初の処理です\n";
        } else if (i === count) {
            result += "  → 最後の処理です\n";
        } else if (i === Math.floor(count / 2)) {
            result += "  → 中間地点です\n";
        }
    }
    
    result += `\n合計${count}回の処理が完了しました！`;
    
    console.log(`合計${count}回の処理が完了しました！`);
    displayResult(result);
}

// 掛け算表のデモ
function multiplicationTable() {
    const numberInput = document.getElementById('numberInput');
    const number = parseInt(numberInput.value);
    
    if (isNaN(number) || number < 1 || number > 12) {
        displayResult("1から12の間の数字を入力してください！");
        return;
    }
    
    let result = `${number}の段の掛け算表:\n\n`;
    
    console.log(`=== ${number}の段の掛け算表 ===`);
    
    for (let i = 1; i <= 9; i++) {
        let calculation = `${number} × ${i} = ${number * i}`;
        console.log(calculation);
        result += calculation + "\n";
    }
    
    // おまけ: 10の段まで
    result += "\n--- おまけ: 10の段まで ---\n";
    for (let i = 10; i <= 10; i++) {
        let calculation = `${number} × ${i} = ${number * i}`;
        console.log(calculation);
        result += calculation + "\n";
    }
    
    displayResult(result);
}

// 配列処理のデモ
function processArray() {
    const arrayInput = document.getElementById('arrayInput');
    const inputText = arrayInput.value.trim();
    
    if (!inputText) {
        displayResult("配列の要素を入力してください！");
        return;
    }
    
    // カンマで分割して配列を作成
    let items = inputText.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (items.length === 0) {
        displayResult("有効な要素を入力してください！");
        return;
    }
    
    let result = `入力された配列: [${items.join(', ')}]\n`;
    result += `要素数: ${items.length}\n\n`;
    
    console.log("=== 配列処理のデモ ===");
    console.log("元の配列:", items);
    
    // 通常のfor文での処理
    result += "=== 通常のfor文での処理 ===\n";
    for (let i = 0; i < items.length; i++) {
        let message = `インデックス${i}: ${items[i]}`;
        console.log(message);
        result += message + "\n";
    }
    
    // for...of文での処理
    result += "\n=== for...of文での処理 ===\n";
    let index = 0;
    for (let item of items) {
        let message = `要素${index + 1}: ${item} (長さ: ${item.length}文字)`;
        console.log(message);
        result += message + "\n";
        index++;
    }
    
    // 配列の統計情報
    result += "\n=== 統計情報 ===\n";
    let totalLength = 0;
    let longestItem = "";
    let shortestItem = items[0];
    
    for (let item of items) {
        totalLength += item.length;
        if (item.length > longestItem.length) {
            longestItem = item;
        }
        if (item.length < shortestItem.length) {
            shortestItem = item;
        }
    }
    
    result += `文字数の合計: ${totalLength}\n`;
    result += `平均文字数: ${(totalLength / items.length).toFixed(1)}\n`;
    result += `最も長い要素: "${longestItem}" (${longestItem.length}文字)\n`;
    result += `最も短い要素: "${shortestItem}" (${shortestItem.length}文字)`;
    
    displayResult(result);
}

// while文のデモ
function demonstrateWhile() {
    console.log("=== while文のデモ ===");
    
    let result = "while文の動作確認:\n\n";
    
    // カウントアップの例
    result += "=== カウントアップの例 ===\n";
    let count = 1;
    while (count <= 5) {
        let message = `カウント: ${count}`;
        console.log(message);
        result += message + "\n";
        count++;
    }
    
    // カウントダウンの例
    result += "\n=== カウントダウンの例 ===\n";
    let countdown = 5;
    while (countdown > 0) {
        let message = `カウントダウン: ${countdown}`;
        console.log(message);
        result += message + "\n";
        countdown--;
    }
    result += "発射！🚀\n";
    
    // 数値当てゲームの例（シミュレーション）
    result += "\n=== 数値当てゲーム（シミュレーション） ===\n";
    let targetNumber = 7;
    let guesses = [3, 9, 5, 7]; // 予め決めた推測値
    let guessIndex = 0;
    let attempts = 0;
    
    while (guessIndex < guesses.length) {
        attempts++;
        let guess = guesses[guessIndex];
        let message = `${attempts}回目の推測: ${guess}`;
        
        if (guess === targetNumber) {
            message += " → 正解！";
            console.log(message);
            result += message + "\n";
            break;
        } else if (guess < targetNumber) {
            message += " → もっと大きい数字です";
        } else {
            message += " → もっと小さい数字です";
        }
        
        console.log(message);
        result += message + "\n";
        guessIndex++;
    }
    
    result += `\n${attempts}回で正解できました！`;
    
    displayResult(result);
}

// for...of文のデモ
function demonstrateForOf() {
    console.log("=== for...of文のデモ ===");
    
    let result = "for...of文の動作確認:\n\n";
    
    // 文字列の処理
    result += "=== 文字列の文字を一つずつ処理 ===\n";
    let text = "JavaScript";
    for (let char of text) {
        let message = `文字: "${char}"`;
        console.log(message);
        result += message + "\n";
    }
    
    // 配列の処理
    result += "\n=== 配列の要素を処理 ===\n";
    let languages = ["JavaScript", "Python", "Java", "C++", "Go"];
    for (let language of languages) {
        let message = `プログラミング言語: ${language}`;
        console.log(message);
        result += message + "\n";
    }
    
    // 数値配列の処理と計算
    result += "\n=== 数値配列の処理 ===\n";
    let numbers = [10, 25, 30, 15, 40];
    let sum = 0;
    let max = numbers[0];
    let min = numbers[0];
    
    for (let number of numbers) {
        sum += number;
        if (number > max) max = number;
        if (number < min) min = number;
        
        let message = `数値: ${number} (累計: ${sum})`;
        console.log(message);
        result += message + "\n";
    }
    
    result += `\n統計結果:\n`;
    result += `合計: ${sum}\n`;
    result += `平均: ${(sum / numbers.length).toFixed(1)}\n`;
    result += `最大値: ${max}\n`;
    result += `最小値: ${min}`;
    
    displayResult(result);
}

// break文とcontinue文のデモ
function demonstrateBreakContinue() {
    console.log("=== break文とcontinue文のデモ ===");
    
    let result = "break文とcontinue文の動作確認:\n\n";
    
    // break文の例
    result += "=== break文の例（5で停止） ===\n";
    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            let message = `${i}に到達したのでループを終了`;
            console.log(message);
            result += message + "\n";
            break;
        }
        let message = `数値: ${i}`;
        console.log(message);
        result += message + "\n";
    }
    
    // continue文の例
    result += "\n=== continue文の例（偶数をスキップ） ===\n";
    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) {
            let message = `${i}は偶数なのでスキップ`;
            console.log(message);
            result += message + "\n";
            continue;
        }
        let message = `奇数: ${i}`;
        console.log(message);
        result += message + "\n";
    }
    
    // 実用例：配列から特定の要素を検索
    result += "\n=== 実用例：配列から特定の要素を検索 ===\n";
    let fruits = ["りんご", "バナナ", "オレンジ", "ぶどう", "メロン"];
    let searchTarget = "オレンジ";
    let found = false;
    
    for (let i = 0; i < fruits.length; i++) {
        let message = `${i + 1}番目を確認: ${fruits[i]}`;
        console.log(message);
        result += message + "\n";
        
        if (fruits[i] === searchTarget) {
            let foundMessage = `→ "${searchTarget}"を発見！検索終了`;
            console.log(foundMessage);
            result += foundMessage + "\n";
            found = true;
            break;
        }
    }
    
    if (!found) {
        result += `"${searchTarget}"は見つかりませんでした。`;
    }
    
    displayResult(result);
}

// ネストしたループのデモ
function demonstrateNestedLoop() {
    console.log("=== ネストしたループのデモ ===");
    
    let result = "ネストしたループの動作確認:\n\n";
    
    // 掛け算表の作成
    result += "=== 掛け算表（3×3） ===\n";
    for (let i = 1; i <= 3; i++) {
        let row = "";
        for (let j = 1; j <= 3; j++) {
            let product = i * j;
            row += `${i}×${j}=${product}  `;
        }
        console.log(`${i}の段: ${row}`);
        result += `${i}の段: ${row}\n`;
    }
    
    // 座標系の例
    result += "\n=== 座標系（4×4のグリッド） ===\n";
    for (let y = 0; y < 4; y++) {
        let line = "";
        for (let x = 0; x < 4; x++) {
            line += `(${x},${y}) `;
        }
        console.log(line);
        result += line + "\n";
    }
    
    // パターン作成の例
    result += "\n=== 星のパターン ===\n";
    for (let i = 1; i <= 5; i++) {
        let stars = "";
        for (let j = 1; j <= i; j++) {
            stars += "★";
        }
        console.log(stars);
        result += stars + "\n";
    }
    
    // 配列の組み合わせ
    result += "\n=== 配列の組み合わせ ===\n";
    let colors = ["赤", "青"];
    let shapes = ["丸", "四角"];
    
    for (let color of colors) {
        for (let shape of shapes) {
            let combination = `${color}い${shape}`;
            console.log(combination);
            result += combination + "\n";
        }
    }
    
    displayResult(result);
}

// 実用的なループの例
function practicalExamples() {
    // この関数は直接呼ばれませんが、参考例として定義
    
    // 配列の要素を変更
    let numbers = [1, 2, 3, 4, 5];
    for (let i = 0; i < numbers.length; i++) {
        numbers[i] = numbers[i] * 2; // 各要素を2倍にする
    }
    
    // 配列のフィルタリング
    let scores = [85, 92, 76, 88, 94, 72, 89];
    let passedScores = [];
    
    for (let score of scores) {
        if (score >= 80) {
            passedScores.push(score);
        }
    }
    
    // 文字列の処理
    let sentence = "Hello World";
    let vowelCount = 0;
    let vowels = "aeiouAEIOU";
    
    for (let char of sentence) {
        if (vowels.includes(char)) {
            vowelCount++;
        }
    }
    
    return {
        doubledNumbers: numbers,
        passedScores: passedScores,
        vowelCount: vowelCount
    };
}

// ページ読み込み時のメッセージ
console.log("🔄 JavaScript基礎講座 - ループ処理");
console.log("準備完了！様々なループ処理を試してみましょう。");
console.log("入力フィールドに値を入れてボタンをクリックしてください！");