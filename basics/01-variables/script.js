// JavaScript 基礎講座 - 変数とデータ型のスクリプト

// 結果を表示するための関数
function displayResult(text) {
    const output = document.getElementById('output');
    output.innerHTML = `<h3>実行結果:</h3><pre>${text}</pre>`;
}

// 練習問題1: 基本の変数
function exercise1() {
    console.log("=== 練習問題1: 基本の変数 ===");
    
    // 様々な変数を宣言
    let studentName = "佐藤一郎";
    let studentAge = 22;
    const schoolName = "JavaScript大学";
    let isPresent = true;
    
    // コンソールに出力
    console.log("学生名:", studentName);
    console.log("年齢:", studentAge);
    console.log("学校名:", schoolName);
    console.log("出席中:", isPresent);
    
    // データ型を確認
    console.log("学生名の型:", typeof studentName);
    console.log("年齢の型:", typeof studentAge);
    console.log("出席状況の型:", typeof isPresent);
    
    // 画面にも結果を表示
    let result = `学生名: ${studentName} (型: ${typeof studentName})
年齢: ${studentAge} (型: ${typeof studentAge})
学校名: ${schoolName}
出席中: ${isPresent} (型: ${typeof isPresent})`;
    
    displayResult(result);
}

// 練習問題2: 計算してみる
function exercise2() {
    console.log("=== 練習問題2: 計算してみる ===");
    
    // 数値の計算
    let price1 = 150;
    let price2 = 200;
    let quantity = 3;
    
    let total = (price1 + price2) * quantity;
    let average = total / 2;
    
    console.log("商品1の価格:", price1);
    console.log("商品2の価格:", price2);
    console.log("数量:", quantity);
    console.log("合計:", total);
    console.log("平均:", average);
    
    // 文字列の結合
    let firstName = "田中";
    let lastName = "花子";
    let fullName = firstName + " " + lastName;
    
    console.log("姓:", firstName);
    console.log("名:", lastName);
    console.log("フルネーム:", fullName);
    
    // 画面に結果を表示
    let result = `=== 計算結果 ===
商品1: ${price1}円
商品2: ${price2}円
数量: ${quantity}個
合計: ${total}円
平均: ${average}円

=== 文字列結合 ===
姓: ${firstName}
名: ${lastName}
フルネーム: ${fullName}`;
    
    displayResult(result);
}

// 練習問題3: テンプレート文字列
function exercise3() {
    console.log("=== 練習問題3: テンプレート文字列 ===");
    
    // ユーザー情報
    let userName = "山田太郎";
    let userAge = 28;
    let userCity = "東京";
    let userHobby = "読書";
    
    // テンプレート文字列を使った文章作成
    let introduction = `はじめまして！
私の名前は${userName}です。
年齢は${userAge}歳で、${userCity}に住んでいます。
趣味は${userHobby}です。
来年は${userAge + 1}歳になります。`;
    
    console.log(introduction);
    
    // 計算を含むテンプレート文字列
    let mathResult = `10 + 20 = ${10 + 20}
15 * 3 = ${15 * 3}
100 / 4 = ${100 / 4}`;
    
    console.log(mathResult);
    
    // 現在の日時を含む
    let now = new Date();
    let timeInfo = `現在の時刻: ${now.getHours()}時${now.getMinutes()}分`;
    
    console.log(timeInfo);
    
    // 画面に結果を表示
    let result = `${introduction}

=== 計算結果 ===
${mathResult}

=== 時刻情報 ===
${timeInfo}`;
    
    displayResult(result);
}

// ページ読み込み時のメッセージ
console.log("📚 JavaScript基礎講座 - 変数とデータ型");
console.log("準備完了！ボタンをクリックして練習問題を実行してみましょう。");
console.log("コンソール（F12キー → Console タブ）でより詳細な結果を確認できます。");

// よくあるエラーの例を関数として定義（実際は実行しない）
function commonErrors() {
    // これらのコードは実行されません（関数内なので）
    // エラーの例として参考にしてください
    
    try {
        // エラー例1: 未定義の変数
        console.log(undefinedVariable);
    } catch (error) {
        console.log("エラー1:", error.message);
    }
    
    try {
        // エラー例2: constの再代入
        const fixedNumber = 100;
        fixedNumber = 200;
    } catch (error) {
        console.log("エラー2:", error.message);
    }
}

// 変数のスコープの例
function scopeExample() {
    let outerVariable = "外側の変数";
    
    if (true) {
        let innerVariable = "内側の変数";
        console.log(outerVariable); // アクセス可能
        console.log(innerVariable); // アクセス可能
    }
    
    console.log(outerVariable); // アクセス可能
    // console.log(innerVariable); // エラー：スコープ外
}