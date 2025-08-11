// JavaScript 基礎講座 - 関数のスクリプト

// 結果を表示するための関数
function displayResult(text) {
    const output = document.getElementById('output');
    output.innerHTML = `<h3>実行結果:</h3><pre>${text}</pre>`;
}

// 個人向け挨拶関数
function personalGreeting() {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    
    if (!name) {
        displayResult("お名前を入力してください！");
        return;
    }
    
    // 複数の挨拶パターンを関数で作成
    function morningGreet(name) {
        return `おはようございます、${name}さん！今日も頑張りましょう！`;
    }
    
    function casualGreet(name) {
        return `こんにちは、${name}さん！お元気ですか？`;
    }
    
    function formalGreet(name) {
        return `${name}様、いつもお世話になっております。`;
    }
    
    // 時間によって挨拶を変える関数
    function getTimeBasedGreeting(name) {
        const hour = new Date().getHours();
        
        if (hour < 12) {
            return morningGreet(name);
        } else if (hour < 18) {
            return casualGreet(name);
        } else {
            return `こんばんは、${name}さん！今日お疲れ様でした。`;
        }
    }
    
    console.log("=== 挨拶関数のデモ ===");
    
    let result = `様々な挨拶パターン:\n\n`;
    result += `朝の挨拶: ${morningGreet(name)}\n`;
    result += `カジュアル: ${casualGreet(name)}\n`;
    result += `フォーマル: ${formalGreet(name)}\n`;
    result += `時間に応じた挨拶: ${getTimeBasedGreeting(name)}\n`;
    
    // 名前の長さをチェックする関数
    function analyzeNameLength(name) {
        if (name.length <= 2) {
            return "短いお名前ですね！";
        } else if (name.length <= 4) {
            return "程よい長さのお名前ですね。";
        } else {
            return "長いお名前ですね。素敵です！";
        }
    }
    
    result += `\n名前の分析: ${analyzeNameLength(name)}`;
    result += `\n文字数: ${name.length}文字`;
    
    console.log(result);
    displayResult(result);
}

// 計算操作の関数群
function calculateOperations() {
    const num1Input = document.getElementById('num1Input');
    const num2Input = document.getElementById('num2Input');
    
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    
    if (isNaN(num1) || isNaN(num2)) {
        displayResult("両方の数値を正しく入力してください！");
        return;
    }
    
    console.log("=== 計算関数のデモ ===");
    
    // 基本的な計算関数群
    const add = (a, b) => a + b;
    const subtract = (a, b) => a - b;
    const multiply = (a, b) => a * b;
    const divide = (a, b) => b !== 0 ? a / b : "エラー: ゼロで割れません";
    
    // より複雑な計算関数
    function power(base, exponent) {
        return Math.pow(base, exponent);
    }
    
    function average(a, b) {
        return (a + b) / 2;
    }
    
    function getOperationSummary(num1, num2) {
        return {
            addition: add(num1, num2),
            subtraction: subtract(num1, num2),
            multiplication: multiply(num1, num2),
            division: divide(num1, num2),
            power: power(num1, num2),
            average: average(num1, num2)
        };
    }
    
    const results = getOperationSummary(num1, num2);
    
    let result = `入力値: ${num1}, ${num2}\n\n`;
    result += `=== 基本演算 ===\n`;
    result += `足し算: ${num1} + ${num2} = ${results.addition}\n`;
    result += `引き算: ${num1} - ${num2} = ${results.subtraction}\n`;
    result += `掛け算: ${num1} × ${num2} = ${results.multiplication}\n`;
    result += `割り算: ${num1} ÷ ${num2} = ${results.division}\n`;
    result += `累乗: ${num1} の ${num2} 乗 = ${results.power}\n`;
    result += `平均: (${num1} + ${num2}) ÷ 2 = ${results.average}\n`;
    
    // 数値の比較関数
    function compareNumbers(a, b) {
        if (a > b) return `${a} が ${b} より大きい`;
        if (a < b) return `${a} が ${b} より小さい`;
        return `${a} と ${b} は等しい`;
    }
    
    result += `\n=== 比較結果 ===\n`;
    result += compareNumbers(num1, num2);
    
    console.log(result);
    displayResult(result);
}

// 温度変換関数
function convertTemperature() {
    const tempInput = document.getElementById('tempInput');
    const celsius = parseFloat(tempInput.value);
    
    if (isNaN(celsius)) {
        displayResult("温度を正しく入力してください！");
        return;
    }
    
    console.log("=== 温度変換関数のデモ ===");
    
    // 温度変換関数群
    function celsiusToFahrenheit(c) {
        return (c * 9/5) + 32;
    }
    
    function celsiusToKelvin(c) {
        return c + 273.15;
    }
    
    function getTemperatureDescription(c) {
        if (c < 0) return "氷点下です！";
        if (c < 10) return "寒いです";
        if (c < 20) return "涼しいです";
        if (c < 30) return "快適です";
        if (c < 35) return "暖かいです";
        return "暑いです！";
    }
    
    // 複数の変換を一度に行う関数
    function convertAllTemperatures(celsius) {
        return {
            celsius: celsius,
            fahrenheit: celsiusToFahrenheit(celsius),
            kelvin: celsiusToKelvin(celsius),
            description: getTemperatureDescription(celsius)
        };
    }
    
    const conversions = convertAllTemperatures(celsius);
    
    let result = `入力温度: ${celsius}°C\n\n`;
    result += `=== 変換結果 ===\n`;
    result += `摂氏: ${conversions.celsius}°C\n`;
    result += `華氏: ${conversions.fahrenheit.toFixed(1)}°F\n`;
    result += `ケルビン: ${conversions.kelvin.toFixed(1)}K\n`;
    result += `\n天気の状態: ${conversions.description}\n`;
    
    // 季節判定関数
    function getSeason(temp) {
        if (temp < 5) return "冬";
        if (temp < 15) return "春/秋";
        if (temp < 25) return "春/秋（快適）";
        return "夏";
    }
    
    result += `推定季節: ${getSeason(celsius)}`;
    
    console.log(result);
    displayResult(result);
}

// アロー関数のデモ
function demonstrateArrowFunctions() {
    console.log("=== アロー関数のデモ ===");
    
    let result = "アロー関数の様々な書き方:\n\n";
    
    // 従来の関数
    function traditionalFunction(name) {
        return `こんにちは、${name}さん！`;
    }
    
    // アロー関数（完全版）
    const arrowFunction = (name) => {
        return `こんにちは、${name}さん！`;
    };
    
    // アロー関数（短縮版）
    const shortArrowFunction = name => `こんにちは、${name}さん！`;
    
    // 複数引数のアロー関数
    const multipleArgs = (a, b, c) => a + b + c;
    
    // 引数なしのアロー関数
    const noArgs = () => "引数なしの関数です";
    
    // 配列操作のアロー関数例
    const numbers = [1, 2, 3, 4, 5];
    const doubled = numbers.map(n => n * 2);
    const evens = numbers.filter(n => n % 2 === 0);
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    
    result += `=== 関数の比較 ===\n`;
    result += `従来の関数: ${traditionalFunction("田中")}\n`;
    result += `アロー関数: ${arrowFunction("田中")}\n`;
    result += `短縮アロー関数: ${shortArrowFunction("田中")}\n`;
    
    result += `\n=== アロー関数の特徴 ===\n`;
    result += `複数引数: ${multipleArgs(1, 2, 3)}\n`;
    result += `引数なし: ${noArgs()}\n`;
    
    result += `\n=== 配列操作での使用例 ===\n`;
    result += `元の配列: [${numbers.join(', ')}]\n`;
    result += `2倍した配列: [${doubled.join(', ')}]\n`;
    result += `偶数のみ: [${evens.join(', ')}]\n`;
    result += `合計: ${sum}\n`;
    
    // 関数を返す関数
    const createMultiplier = factor => number => number * factor;
    const double = createMultiplier(2);
    const triple = createMultiplier(3);
    
    result += `\n=== 高階関数の例 ===\n`;
    result += `5を2倍: ${double(5)}\n`;
    result += `5を3倍: ${triple(5)}`;
    
    console.log(result);
    displayResult(result);
}

// スコープのデモ
function demonstrateScope() {
    console.log("=== スコープのデモ ===");
    
    let result = "スコープ（変数の有効範囲）の説明:\n\n";
    
    // グローバル変数
    let globalVar = "グローバル変数";
    
    function outerFunction() {
        let outerVar = "外側の関数の変数";
        
        function innerFunction() {
            let innerVar = "内側の関数の変数";
            
            // 内側からは全ての変数にアクセス可能
            return {
                global: globalVar,
                outer: outerVar,
                inner: innerVar
            };
        }
        
        // 外側からは内側の変数にはアクセス不可
        return {
            canAccessGlobal: globalVar,
            canAccessOuter: outerVar,
            innerResult: innerFunction()
            // cannotAccessInner: innerVar // これはエラーになる
        };
    }
    
    const scopeResult = outerFunction();
    
    result += `=== 変数のアクセス可能範囲 ===\n`;
    result += `グローバル変数: ${globalVar}\n`;
    result += `外側関数から見た結果:\n`;
    result += `  - グローバル: ${scopeResult.canAccessGlobal}\n`;
    result += `  - 外側の変数: ${scopeResult.canAccessOuter}\n`;
    result += `内側関数から見た結果:\n`;
    result += `  - グローバル: ${scopeResult.innerResult.global}\n`;
    result += `  - 外側: ${scopeResult.innerResult.outer}\n`;
    result += `  - 内側: ${scopeResult.innerResult.inner}\n`;
    
    // let, const, varの違い
    function showVariableScope() {
        var varVariable = "var変数";
        let letVariable = "let変数";
        const constVariable = "const変数";
        
        if (true) {
            var varInBlock = "ブロック内のvar";
            let letInBlock = "ブロック内のlet";
            const constInBlock = "ブロック内のconst";
        }
        
        return {
            var: varVariable,
            let: letVariable,
            const: constVariable,
            varInBlock: typeof varInBlock !== 'undefined' ? varInBlock : "undefined",
            // letInBlock と constInBlock はここではアクセス不可
        };
    }
    
    const varResult = showVariableScope();
    
    result += `\n=== var, let, const の違い ===\n`;
    result += `var変数: ${varResult.var}\n`;
    result += `let変数: ${varResult.let}\n`;
    result += `const変数: ${varResult.const}\n`;
    result += `ブロック外からのvar: ${varResult.varInBlock}\n`;
    result += `（let, constはブロック外からアクセス不可）`;
    
    console.log(result);
    displayResult(result);
}

// 実用的な関数のデモ
function demonstratePracticalFunctions() {
    console.log("=== 実用的な関数のデモ ===");
    
    let result = "日常的に使える実用関数の例:\n\n";
    
    // 文字列操作関数
    function formatName(firstName, lastName) {
        return `${lastName} ${firstName}`;
    }
    
    function validateEmail(email) {
        return email.includes('@') && email.includes('.');
    }
    
    function generatePassword(length = 8) {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let password = '';
        for (let i = 0; i < length; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    }
    
    // 数値処理関数
    function formatCurrency(amount) {
        return `¥${amount.toLocaleString()}`;
    }
    
    function calculateTax(price, taxRate = 0.1) {
        return Math.floor(price * (1 + taxRate));
    }
    
    function isEven(number) {
        return number % 2 === 0;
    }
    
    // 配列処理関数
    function getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    
    function removeDuplicates(array) {
        return [...new Set(array)];
    }
    
    // 日付処理関数
    function formatDate(date = new Date()) {
        return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    }
    
    function getDaysUntilDate(targetDate) {
        const today = new Date();
        const target = new Date(targetDate);
        const diffTime = target - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }
    
    // 関数の実行例
    result += `=== 文字列処理関数 ===\n`;
    result += `名前フォーマット: ${formatName("太郎", "田中")}\n`;
    result += `メール検証: test@example.com → ${validateEmail("test@example.com")}\n`;
    result += `パスワード生成: ${generatePassword(10)}\n`;
    
    result += `\n=== 数値処理関数 ===\n`;
    result += `通貨フォーマット: ${formatCurrency(1234567)}\n`;
    result += `税込み価格: 1000円 → ${formatCurrency(calculateTax(1000))}\n`;
    result += `偶数判定: 42 → ${isEven(42)}, 33 → ${isEven(33)}\n`;
    
    const sampleArray = [1, 2, 3, 2, 4, 1, 5];
    const fruits = ["りんご", "バナナ", "オレンジ", "ぶどう"];
    
    result += `\n=== 配列処理関数 ===\n`;
    result += `ランダム選択: ${getRandomItem(fruits)}\n`;
    result += `重複削除: [${sampleArray.join(', ')}] → [${removeDuplicates(sampleArray).join(', ')}]\n`;
    
    result += `\n=== 日付処理関数 ===\n`;
    result += `今日の日付: ${formatDate()}\n`;
    
    // 未来の日付を作成（30日後）
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    result += `30日後まで: ${getDaysUntilDate(futureDate)}日`;
    
    console.log(result);
    displayResult(result);
}

// ページ読み込み時のメッセージ
console.log("🔧 JavaScript基礎講座 - 関数");
console.log("準備完了！様々な関数を試してみましょう。");
console.log("関数は再利用可能なコードブロックです。効率的なプログラミングの基本です！");