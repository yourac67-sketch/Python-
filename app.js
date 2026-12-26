"use strict";

const PYODIDE_VERSION = "v314.0.8";
const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/" + PYODIDE_VERSION + "/full/";
const PYODIDE_SCRIPT = PYODIDE_BASE + "pyodide.js";

const lessons = [
  {
    title: "Pythonってなに？",
    subtitle: "最初のプログラムを動かしてみよう",
    level: "入門",
    time: "5分",
    icon: "🚀",
    summary: "Pythonの役割と、画面に文字を表示する print() を学ぶ。",
    paragraphs: [
      "Python（パイソン）は、コンピューターにやってほしいことを伝えるためのプログラミング言語だよ。文章に近い書き方で、初めてでも読みやすいのが特徴。",
      "まずは print() を使って、文字や数字を画面に表示してみよう。表示したい文字は、半角のダブルクォーテーションで囲むよ。",
      "Pythonでは、# の後ろに書いた部分はコメントになるよ。コメントはメモなので、プログラムの実行結果には出てこない。"
    ],
    code: "# はじめてのPython！\nprint(\"Hello, Python!\")\nprint(\"こんにちは！\")\nprint(2026)",
    taskTitle: "自分のメッセージを表示しよう",
    taskText: "print() を使って、自分で決めたメッセージを2行表示してみよう。文字は \" \" で囲んでね。",
    hint: "print(\"Pythonを勉強中！\")\nprint(\"一歩ずつがんばるぞ！\")",
    quiz: {
      question: "画面に文字を表示するときに使う命令はどれ？",
      options: ["show()", "print()", "writeText()"],
      answer: 1,
      explain: "print() は、文字や数字などを画面に表示する命令だよ。"
    },
    tip: "print のつづりは p r i n t。最後の t まで忘れずに！"
  },
  {
    title: "文字・数字・データの種類",
    subtitle: "Pythonがデータをどう見分けるか知ろう",
    level: "入門",
    time: "6分",
    icon: "🔤",
    summary: "文字列・整数・小数・真偽値の違いを知る。",
    paragraphs: [
      "プログラムでは、扱うデータの種類を「データ型」と呼ぶよ。たとえば 12 は整数、3.14 は小数、\"Python\" は文字列。",
      "文字列は str、整数は int、小数は float、True と False は bool という種類だよ。文字列はクォーテーションで囲み、数字はそのまま書く。",
      "type() を使うと、データの種類を確認できるよ。"
    ],
    code: "print(type(\"こんにちは\"))\nprint(type(12))\nprint(type(3.14))\nprint(type(True))",
    taskTitle: "データ型を調べよう",
    taskText: "好きな文字列・整数・小数を1つずつ用意して、type() で種類を表示してみよう。",
    hint: "print(type(\"ねこ\"))\nprint(type(5))\nprint(type(2.5))",
    quiz: {
      question: "文字列を表しているのはどれ？",
      options: ["25", "\"25\"", "25.0"],
      answer: 1,
      explain: "\"25\" はクォーテーションで囲まれているので文字列だよ。"
    },
    tip: "25 と \"25\" は見た目が似ていても別のデータ。前者は数字、後者は文字だよ。"
  },
  {
    title: "変数を使ってみよう",
    subtitle: "データに名前をつけて保存する",
    level: "入門",
    time: "6分",
    icon: "📦",
    summary: "変数を作り、保存した値を何度も使う。",
    paragraphs: [
      "変数は、データを入れておく箱のようなもの。たとえば score = 100 と書くと、score という名前の変数に 100 が入るよ。",
      "変数を使うと、同じ値を何度も書かなくてよくなる。あとから値を入れ替えることもできるよ。",
      "変数名は英字や数字、アンダースコアなどを使えるよ。ただし数字から始めることはできない。内容が分かる名前をつけよう。"
    ],
    code: "player_name = \"Sakura\"\nscore = 120\nlevel = 3\n\nprint(player_name)\nprint(score)\nprint(\"レベル:\", level)",
    taskTitle: "自分のプロフィールを作ろう",
    taskText: "name と favorite の2つの変数を作り、好きな名前と好きなものを保存して表示してみよう。",
    hint: "name = \"Sakura\"\nfavorite = \"ゲーム\"\nprint(name)\nprint(favorite)",
    quiz: {
      question: "変数 score に 10 を入れる正しい書き方は？",
      options: ["10 = score", "score == 10", "score = 10"],
      answer: 2,
      explain: "変数名 = 値 の順番で書くよ。= は値を代入する記号。"
    },
    tip: "プログラミングの = は「右側の値を左側の変数に入れる」という意味で使うことが多いよ。"
  },
  {
    title: "計算してみよう",
    subtitle: "Pythonを電卓として使ってみる",
    level: "入門",
    time: "7分",
    icon: "➗",
    summary: "足し算・引き算・掛け算・割り算と便利な演算子を学ぶ。",
    paragraphs: [
      "Pythonでは、計算も簡単。足し算は +、引き算は -、掛け算は *、割り算は / を使うよ。",
      "// は小数部分を切り捨てた割り算、% は割り算の余り、** は累乗（べき乗）を求める記号だよ。",
      "計算の順番は、ふつうの算数と同じように、かっこの中や掛け算・割り算が先になるよ。"
    ],
    code: "print(8 + 4)\nprint(8 - 4)\nprint(8 * 4)\nprint(8 / 4)\n\nprint(17 // 5)  # 3\nprint(17 % 5)   # 2\nprint(2 ** 3)   # 8",
    taskTitle: "合計と余りを計算しよう",
    taskText: "好きな2つの数字を使って、合計・掛け算・割り算の余りをそれぞれ表示してみよう。",
    hint: "a = 23\nb = 4\nprint(a + b)\nprint(a * b)\nprint(a % b)",
    quiz: {
      question: "17 % 5 の結果はどれ？",
      options: ["3", "2", "3.4"],
      answer: 1,
      explain: "17 を 5 で割ると、5 が3回入って2余るので答えは 2 だよ。"
    },
    tip: "掛け算は x ではなく *、割り算は ÷ ではなく / を使うよ。"
  },
  {
    title: "入力を受け取ろう",
    subtitle: "input() と int() でプログラムを会話させる",
    level: "基礎",
    time: "8分",
    icon: "⌨️",
    summary: "キーボードから入力を受け取り、数値に変換する。",
    paragraphs: [
      "input() を使うと、プログラムを使う人から文字を受け取れるよ。たとえば name = input(\"名前は？ \") のように書く。",
      "大切なポイントは、input() が受け取る値は基本的に文字列だということ。数字を入力しても、そのままでは計算に使えないよ。",
      "数字として計算したいときは int() で整数に、float() で小数に変換しよう。この練習画面では、実行欄の「プログラムへの入力」に1行ずつ入力してから実行できるよ。"
    ],
    code: "name = input(\"名前を入力してね: \")\nage = int(input(\"年齢を入力してね: \"))\n\nprint(\"こんにちは、\" + name + \"さん！\")\nprint(\"来年は\", age + 1, \"歳だね！\")",
    taskTitle: "入力された数字に1を足そう",
    taskText: "input() で数字を受け取り、int() で整数に変換して、1を足した結果を表示しよう。実行欄の入力には 9 などの数字を1行で入れてね。",
    hint: "number = int(input(\"数字を入力: \"))\nprint(number + 1)",
    inputPlaceholder: "9 など、入力する値を1行ずつ入力",
    quiz: {
      question: "input() で受け取った \"15\" を整数に変換するには？",
      options: ["str(\"15\")", "int(\"15\")", "print(\"15\")"],
      answer: 1,
      explain: "int() は文字列や小数などを整数に変換するための関数だよ。"
    },
    tip: "この練習ページでは、入力欄に値を1行ずつ書いてから実行してね。input() を呼び出す回数分の行を用意しよう。"
  },
  {
    title: "条件分岐 if",
    subtitle: "条件によって動きを変える",
    level: "基礎",
    time: "8分",
    icon: "🔀",
    summary: "if・elif・else で条件ごとに処理を分ける。",
    paragraphs: [
      "if は「もし〜なら」という意味。条件が正しいときだけ、その下の処理を実行するよ。",
      "条件が正しくない場合の処理は else に書けるよ。条件をいくつかに分けたいときは elif を使う。",
      "if や else の行の最後には : をつけるよ。条件に当てはまる処理は、次の行から4つ分くらい字下げ（インデント）して書こう。"
    ],
    code: "score = 82\n\nif score >= 80:\n    print(\"合格！\")\nelse:\n    print(\"もう少し！\")",
    taskTitle: "点数でメッセージを変えよう",
    taskText: "score に点数を入れて、80以上なら「すばらしい！」、それ以外なら「次も挑戦！」と表示してみよう。",
    hint: "score = 75\nif score >= 80:\n    print(\"すばらしい！\")\nelse:\n    print(\"次も挑戦！\")",
    quiz: {
      question: "if 文の条件を書く行の最後につける記号は？",
      options: [":（コロン）", ";（セミコロン）", ".（ピリオド）"],
      answer: 0,
      explain: "Pythonでは if score > 0: のように、条件の後ろにコロンをつけるよ。"
    },
    tip: "Pythonはインデント（字下げ）がとても大切。if の中の処理は、同じ幅で字下げしよう。"
  },
  {
    title: "for でくり返そう",
    subtitle: "同じ処理を何回も実行する",
    level: "基礎",
    time: "8分",
    icon: "🔁",
    summary: "for と range() で決まった回数のくり返しを作る。",
    paragraphs: [
      "同じ処理を何度も書くかわりに、for を使うとまとめて実行できるよ。",
      "for i in range(5): と書くと、i が 0、1、2、3、4 と変わりながら、下の処理を5回くり返す。",
      "range(開始, 終了) と書くこともできるよ。終了の数字そのものは含まれないので注意しよう。"
    ],
    code: "for i in range(5):\n    print(\"こんにちは！\")\n\nprint(\"---\")\n\nfor number in range(1, 4):\n    print(number)",
    taskTitle: "1から5まで表示しよう",
    taskText: "for と range() を使って、1、2、3、4、5 を1行ずつ表示してみよう。",
    hint: "for number in range(1, 6):\n    print(number)",
    quiz: {
      question: "range(3) のとき、i に入る数字の組み合わせは？",
      options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3"],
      answer: 1,
      explain: "range(3) は 0 から始まり、3の手前までなので 0、1、2 の3回だよ。"
    },
    tip: "range(1, 6) は 1 から 5 まで。最後の 6 は含まれないよ。"
  },
  {
    title: "while でくり返そう",
    subtitle: "条件が成り立つ間、処理を続ける",
    level: "基礎",
    time: "8分",
    icon: "♻️",
    summary: "while と break を使ったくり返しを学ぶ。",
    paragraphs: [
      "while は「条件が正しい間、くり返す」という命令だよ。回数が決まっていない処理に使うことがある。",
      "条件がいつまでも True のままだと、ずっと終わらないループになることがあるよ。くり返しの中で条件を変えることが大切。",
      "break を使うと、くり返しを途中で終わらせられるよ。"
    ],
    code: "count = 1\n\nwhile count <= 5:\n    print(count)\n    count = count + 1\n\nprint(\"おしまい！\")",
    taskTitle: "カウントダウンを作ろう",
    taskText: "count を 3 から始めて、3、2、1 と表示したあと「スタート！」と表示してみよう。",
    hint: "count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint(\"スタート！\")",
    quiz: {
      question: "while のくり返しを途中で終了させる命令は？",
      options: ["stop", "break", "end"],
      answer: 1,
      explain: "break を実行すると、そのループから抜け出せるよ。"
    },
    tip: "while を使うときは、いつか条件が False になるか確認しよう。"
  },
  {
    title: "リストでまとめて保存",
    subtitle: "複数のデータをひとつにまとめる",
    level: "応用の入口",
    time: "9分",
    icon: "🧺",
    summary: "リストを作り、要素を取り出したり追加したりする。",
    paragraphs: [
      "リストは、複数のデータを順番にまとめて保存できる入れ物。角かっこ [ ] の中に、カンマで区切って書くよ。",
      "リストの番号（インデックス）は 0 から始まるよ。最初の要素は fruits[0]、次の要素は fruits[1]。",
      "append() を使うと、リストの最後にデータを追加できる。len() を使えば、要素の数を調べられるよ。"
    ],
    code: "fruits = [\"りんご\", \"バナナ\", \"ぶどう\"]\n\nprint(fruits[0])\nfruits.append(\"みかん\")\nprint(fruits)\nprint(\"種類:\", len(fruits))",
    taskTitle: "好きなものリストを作ろう",
    taskText: "好きなものを3つ入れたリストを作って、append() で4つ目を追加し、全部表示してみよう。",
    hint: "favorites = [\"ゲーム\", \"本\", \"音楽\"]\nfavorites.append(\"スポーツ\")\nprint(favorites)",
    quiz: {
      question: "リスト items の最初の要素を取り出す書き方は？",
      options: ["items[1]", "items[0]", "items.first"],
      answer: 1,
      explain: "リストのインデックスは0から始まるので、最初の要素は items[0] だよ。"
    },
    tip: "リストの中身を順番に調べたいときは for item in items: も使えるよ。"
  },
  {
    title: "関数を作ってみよう",
    subtitle: "処理をまとめて、何度も使えるようにする",
    level: "応用の入口",
    time: "9分",
    icon: "🧩",
    summary: "def・引数・return を使って関数を作る。",
    paragraphs: [
      "関数は、いくつかの処理をひとまとめにしたもの。def を使って名前をつけると、あとから何度でも呼び出せるよ。",
      "関数に渡すデータを引数というよ。たとえば greet(\"Sakura\") のように、呼び出すときに値を渡せる。",
      "return を使うと、関数の計算結果などを呼び出した場所に返せるよ。"
    ],
    code: "def greet(name):\n    print(\"こんにちは、\" + name + \"さん！\")\n\ngreet(\"Sakura\")\ngreet(\"Haruto\")\n\n\ndef add(a, b):\n    return a + b\n\nanswer = add(3, 5)\nprint(answer)",
    taskTitle: "2倍にする関数を作ろう",
    taskText: "number を受け取り、その2倍の値を return で返す double() 関数を作って実行してみよう。",
    hint: "def double(number):\n    return number * 2\n\nprint(double(7))",
    quiz: {
      question: "Pythonで関数を定義するときに使うキーワードは？",
      options: ["function", "make", "def"],
      answer: 2,
      explain: "Pythonでは def の後ろに関数名と()を書いて関数を作るよ。"
    },
    tip: "関数名は「何をする関数か」が伝わる名前にすると、あとから読みやすいよ。"
  },
  {
    title: "辞書でデータを管理",
    subtitle: "名前と値をセットで保存する",
    level: "応用の入口",
    time: "9分",
    icon: "📚",
    summary: "辞書（dict）のキーと値を使って情報を管理する。",
    paragraphs: [
      "辞書は、名前（キー）とデータ（値）をセットにして保存する仕組みだよ。波かっこ { } を使って作る。",
      "たとえば player = {\"name\": \"Sakura\", \"score\": 120} のように書くと、name や score というキーで値を取り出せる。",
      "新しいキーに値を代入すれば、データを追加したり変更したりできるよ。"
    ],
    code: "player = {\n    \"name\": \"Sakura\",\n    \"score\": 120,\n    \"level\": 3\n}\n\nprint(player[\"name\"])\nprint(player[\"score\"])\n\nplayer[\"score\"] = 150\nplayer[\"team\"] = \"blue\"\nprint(player)",
    taskTitle: "ゲームのプレイヤー情報を作ろう",
    taskText: "name と score を持つ辞書を作り、score を変更してから表示してみよう。",
    hint: "player = {\"name\": \"Aoi\", \"score\": 50}\nplayer[\"score\"] = 80\nprint(player)",
    quiz: {
      question: "辞書の値を取り出すときに使うものは？",
      options: ["番号だけ", "キー", "リストの長さ"],
      answer: 1,
      explain: "辞書は player[\"score\"] のように、キーを指定して値を取り出すよ。"
    },
    tip: "リストは順番で取り出す、辞書はキーの名前で取り出す、と覚えると分かりやすいよ。"
  },
  {
    title: "ミニゲームを作ろう！",
    subtitle: "random を使って数字当てゲームに挑戦",
    level: "チャレンジ",
    time: "12分",
    icon: "🎮",
    summary: "学んだ input・int・if と random を組み合わせる。",
    paragraphs: [
      "最後は、1から10までの数字を当てるミニゲームを作ろう。random モジュールを使うと、ランダムな数字を作れるよ。",
      "import random と書くと random モジュールを使えるようになる。random.randint(1, 10) は、1から10までの整数をランダムに選ぶよ。",
      "入力された数字を int() で整数にして、if で正解かどうかを調べる。実行欄の入力に、予想する数字を1行で入力してね。"
    ],
    code: "import random\n\nanswer = random.randint(1, 10)\nguess = int(input(\"1から10の数字を予想してね: \"))\n\nif guess == answer:\n    print(\"大正解！すごい！\")\nelse:\n    print(\"おしい！正解は\", answer, \"でした\")",
    taskTitle: "数字当てゲームを動かそう",
    taskText: "入力欄に1から10までの数字を1つ入れて実行しよう。何度か試して、正解メッセージが出るか確かめてみよう。",
    hint: "import random\nanswer = random.randint(1, 10)\nguess = int(input(\"数字は？ \"))\nif guess == answer:\n    print(\"正解！\")\nelse:\n    print(\"もう一度挑戦！ 正解:\", answer)",
    inputPlaceholder: "1〜10の数字を1つ入力",
    quiz: {
      question: "1から10までの整数をランダムに選ぶコードは？",
      options: ["random.randint(1, 10)", "random.choice(1, 10)", "rand(1..10)"],
      answer: 0,
      explain: "random.randint(a, b) は a 以上 b 以下の整数をランダムに返すよ。"
    },
    tip: "ここまでで print・変数・計算・入力・条件分岐などを使ったよ。少しずつ組み合わせていこう！"
  }
];

const pageContent = document.getElementById("pageContent");
const homeTemplate = pageContent.innerHTML;
const lessonNav = document.getElementById("lessonNav");
const sidebar = document.getElementById("sidebar");
let currentLesson = 0;
let currentView = "home";
let pyodide = null;
let pyodideLoading = null;
let toastTimer = null;
let completed = loadCompleted();

function loadCompleted() {
  try {
    const stored = JSON.parse(localStorage.getItem("pythonQuestCompleted") || "[]");
    return Array.isArray(stored) ? stored.filter(function (n) { return Number.isInteger(n) && n >= 0 && n < lessons.length; }) : [];
  } catch (error) {
    return [];
  }
}

function saveCompleted() {
  try {
    localStorage.setItem("pythonQuestCompleted", JSON.stringify(completed));
  } catch (error) {
    showToast("このブラウザでは進捗を保存できなかったよ");
  }
}

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 2300);
}

function progressPercent() {
  return Math.round((completed.length / lessons.length) * 100);
}

function updateProgress() {
  const count = completed.length;
  const percent = progressPercent();
  document.getElementById("sideCount").textContent = count + "/" + lessons.length;
  document.getElementById("sidePercent").textContent = percent + "%";
  document.getElementById("sideProgress").style.width = percent + "%";

  const completedStat = document.getElementById("completedStat");
  const progressStat = document.getElementById("progressStat");
  if (completedStat) completedStat.innerHTML = count + ' <small>/ ' + lessons.length + "</small>";
  if (progressStat) progressStat.innerHTML = percent + "<small>%</small>";

  const sideProgress = document.querySelector(".side-progress-track span");
  if (sideProgress) sideProgress.style.width = percent + "%";

  renderSidebar();
}

function renderSidebar() {
  lessonNav.innerHTML = "";
  lessons.forEach(function (lesson, index) {
    const button = make("button", "");
    button.type = "button";
    if (currentView === "lesson" && currentLesson === index) button.classList.add("current");
    if (completed.includes(index)) button.classList.add("done");
    const number = make("span", "lesson-number", completed.includes(index) ? "✓" : String(index + 1).padStart(2, "0"));
    const name = make("span", "lesson-name", lesson.title);
    button.append(number, name);
    button.addEventListener("click", function () { renderLesson(index); });
    lessonNav.appendChild(button);
  });
  document.getElementById("homeNav").classList.toggle("active", currentView === "home");
  document.getElementById("allLessonsNav").classList.toggle("active", currentView === "all");
  document.querySelector(".lesson-list-label").style.color = currentView === "lesson" ? "#c9c2ff" : "";
}

function makeLessonCard(index) {
  const lesson = lessons[index];
  const card = make("button", "lesson-card");
  card.type = "button";
  const top = make("div", "lesson-card-top");
  top.append(make("span", "lesson-card-number", "LESSON " + String(index + 1).padStart(2, "0")));
  top.append(make("span", "lesson-card-status", completed.includes(index) ? "✓ 完了" : lesson.icon));
  const title = make("h3", "", lesson.title);
  const summary = make("p", "", lesson.summary);
  const bottom = make("div", "lesson-card-bottom");
  bottom.append(make("span", "lesson-tag", lesson.level));
  bottom.append(make("span", "", lesson.time));
  card.append(top, title, summary, bottom);
  card.addEventListener("click", function () { renderLesson(index); });
  return card;
}

function bindHomeButtons() {
  document.getElementById("startLearning").addEventListener("click", function () { renderLesson(0); });
  document.getElementById("seeAllLessons").addEventListener("click", renderAllLessons);
  document.getElementById("homeLessonGrid").innerHTML = "";
  lessons.forEach(function (lesson, index) {
    document.getElementById("homeLessonGrid").appendChild(makeLessonCard(index));
  });
  updateProgress();
}

function renderHome() {
  currentView = "home";
  pageContent.innerHTML = homeTemplate;
  document.getElementById("breadcrumbCurrent").textContent = "講座トップ";
  bindHomeButtons();
  renderSidebar();
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAllLessons() {
  currentView = "all";
  document.getElementById("breadcrumbCurrent").textContent = "レッスン一覧";
  pageContent.innerHTML = "";
  const header = make("section", "all-lessons-header");
  header.append(make("p", "eyebrow", "YOUR LEARNING PATH"));
  header.append(make("h1", "", "すべてのレッスン"));
  header.append(make("p", "", "気になるテーマを選んで復習することもできるよ。"));
  const search = make("input", "search-box");
  search.type = "search";
  search.placeholder = "レッスンを検索...";
  search.setAttribute("aria-label", "レッスンを検索");
  const grid = make("section", "lesson-grid");
  grid.setAttribute("aria-label", "すべてのレッスン");
  function drawCards(query) {
    grid.innerHTML = "";
    const normalized = query.trim().toLowerCase();
    lessons.forEach(function (lesson, index) {
      const searchable = (lesson.title + " " + lesson.summary + " " + lesson.level).toLowerCase();
      if (!normalized || searchable.includes(normalized)) grid.appendChild(makeLessonCard(index));
    });
    if (!grid.children.length) grid.appendChild(make("p", "explain-text", "見つからなかったよ。別の言葉で検索してみてね。"));
  }
  search.addEventListener("input", function () { drawCards(search.value); });
  const note = make("section", "bottom-note");
  note.append(make("span", "note-icon", "🧭"));
  const noteText = make("div", "");
  noteText.append(make("strong", "", "おすすめの進め方"));
  noteText.append(make("p", "", "最初のレッスンから順番に進めると、前に学んだ知識を次のレッスンで使えるよ。"));
  note.appendChild(noteText);
  pageContent.append(header, search, grid, note, makeFooter());
  drawCards("");
  renderSidebar();
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function makeFooter() {
  const footer = make("footer", "site-footer");
  footer.append(make("span", "", "PYTHON QUEST"));
  footer.append(make("span", "", "小さな一歩が、大きなプログラムになる。"));
  return footer;
}

function addParagraphs(container, paragraphs) {
  paragraphs.forEach(function (paragraph) {
    container.appendChild(make("p", "explain-text", paragraph));
  });
}

function createCodeRunner(lesson) {
  const card = make("section", "content-card code-card");
  const toolbar = make("div", "code-toolbar");
  const toolbarLeft = make("div", "code-toolbar-left");
  toolbarLeft.append(make("span", "file-dot"));
  toolbarLeft.append(make("strong", "", "main.py"));
  toolbar.append(toolbarLeft, make("small", "", "PYTHON 3"));
  const editorWrap = make("div", "code-editor-wrap");
  const editor = make("textarea", "code-editor");
  editor.id = "codeEditor";
  editor.spellcheck = false;
  editor.autocapitalize = "off";
  editor.autocomplete = "off";
  editor.autocorrect = "off";
  editor.setAttribute("aria-label", "Pythonコードエディター");
  editor.value = lesson.code;
  editorWrap.appendChild(editor);

  const inputArea = make("div", "runner-input-area");
  const inputLabel = make("label", "", "プログラムへの入力（input() を使うとき）");
  inputLabel.htmlFor = "programInput";
  const programInput = make("textarea", "runner-input");
  programInput.id = "programInput";
  programInput.rows = 2;
  programInput.placeholder = lesson.inputPlaceholder || "入力が必要な場合、値を1行ずつ入力";
  programInput.setAttribute("aria-label", "Pythonプログラムへの入力");
  inputArea.append(inputLabel, programInput, make("p", "runner-help", "input() を使う回数分、値を1行ずつ入力してね。入力が不要なら空欄でOK。"));

  const actions = make("div", "runner-actions");
  const runButton = make("button", "run-button", "▶ 実行する");
  runButton.type = "button";
  const resetButton = make("button", "secondary-button", "元に戻す");
  resetButton.type = "button";
  const copyButton = make("button", "copy-button", "コードをコピー");
  copyButton.type = "button";
  const status = make("span", "run-status", "初回実行時にPython環境を読み込むよ");
  actions.append(runButton, resetButton, copyButton, status);

  const outputWrap = make("div", "output-wrap");
  const outputHead = make("div", "output-head");
  outputHead.append(make("span", "", "OUTPUT / 実行結果"));
  const clearOutput = make("button", "copy-button", "消去");
  clearOutput.type = "button";
  outputHead.appendChild(clearOutput);
  const output = make("pre", "output-box", "ここに実行結果が表示されるよ。");
  output.id = "pythonOutput";
  outputWrap.append(outputHead, output);

  card.append(toolbar, editorWrap, inputArea, actions, outputWrap);

  editor.addEventListener("keydown", function (event) {
    if (event.key === "Tab") {
      event.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.slice(0, start) + "    " + editor.value.slice(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
    }
  });

  resetButton.addEventListener("click", function () {
    editor.value = lesson.code;
    output.textContent = "コードを最初の状態に戻したよ。";
    output.classList.remove("error");
    status.textContent = "リセットしました";
  });

  copyButton.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(editor.value);
      showToast("コードをコピーしたよ！");
    } catch (error) {
      editor.focus();
      editor.select();
      showToast("コードを選択したよ。コピーしてね");
    }
  });

  clearOutput.addEventListener("click", function () {
    output.textContent = "出力を消去しました。";
    output.classList.remove("error");
  });

  runButton.addEventListener("click", async function () {
    const code = editor.value;
    if (!code.trim()) {
      output.textContent = "コードを入力してから実行してね。";
      return;
    }
    runButton.disabled = true;
    runButton.textContent = "⏳ 実行中...";
    status.textContent = "Pythonを準備しています...";
    output.textContent = "Python環境を準備中...";
    output.classList.remove("error");
    try {
      await ensurePyodide();
      const inputLines = programInput.value.replace(/\r/g, "").split("\n");
      if (!programInput.value.length) inputLines.length = 0;
      pyodide.globals.set("__course_input_json", JSON.stringify(inputLines));
      await pyodide.runPythonAsync(
        "import builtins, io, json, sys\n" +
        "__course_output_stream = io.StringIO()\n" +
        "sys.stdout = __course_output_stream\n" +
        "sys.stderr = __course_output_stream\n" +
        "__course_input_values = iter(json.loads(__course_input_json))\n" +
        "if not hasattr(builtins, '_python_quest_original_input'):\n" +
        "    builtins._python_quest_original_input = builtins.input\n" +
        "def __python_quest_input(prompt=''):\n" +
        "    print(prompt, end='')\n" +
        "    try:\n" +
        "        return next(__course_input_values)\n" +
        "    except StopIteration:\n" +
        "        raise EOFError('入力欄に値を1行ずつ入力してから、もう一度実行してね。')\n" +
        "builtins.input = __python_quest_input\n"
      );
      let finalValue = null;
      let runError = null;
      try {
        finalValue = await pyodide.runPythonAsync(code);
        status.textContent = "実行完了";
      } catch (pythonError) {
        runError = pythonError;
        status.textContent = "エラーが発生しました";
        output.classList.add("error");
      }
      let resultText = pyodide.runPython("__course_output_stream.getvalue()");
      if (resultText && resultText.length) {
        output.textContent = resultText;
      } else if (finalValue !== null && finalValue !== undefined && typeof finalValue !== "object") {
        output.textContent = String(finalValue);
      } else if (!runError) {
        output.textContent = "実行完了！ print() を使うと結果を表示できるよ。";
      } else {
        output.textContent = "プログラムでエラーが発生したよ。下の内容を確認してね。";
      }
      if (runError) {
        output.textContent += (output.textContent ? "\n\n" : "") + String(runError);
      }
    } catch (error) {
      output.textContent = "Python環境を読み込めなかったよ。\nインターネット接続を確認して、もう一度試してね。\n\n" + String(error);
      output.classList.add("error");
      status.textContent = "読み込みに失敗しました";
    } finally {
      runButton.disabled = false;
      runButton.textContent = "▶ 実行する";
    }
  });

  return card;
}

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (pyodideLoading) return pyodideLoading;
  pyodideLoading = new Promise(function (resolve, reject) {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const existing = document.querySelector('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = PYODIDE_SCRIPT;
    script.async = true;
    script.dataset.pyodide = "true";
    script.onload = resolve;
    script.onerror = function () { reject(new Error("Pyodide CDNを読み込めませんでした")); };
    document.head.appendChild(script);
  }).then(async function () {
    if (!window.loadPyodide) throw new Error("loadPyodide() が見つかりません");
    pyodide = await window.loadPyodide({ indexURL: PYODIDE_BASE });
    return pyodide;
  }).catch(function (error) {
    pyodideLoading = null;
    throw error;
  });
  return pyodideLoading;
}

function createTask(lesson) {
  const task = make("section", "task-card");
  task.append(make("div", "task-label", "TRY IT YOURSELF"));
  task.append(make("h3", "", lesson.taskTitle));
  task.append(make("p", "", lesson.taskText));
  const hintButton = make("button", "secondary-button", "ヒントを見る");
  hintButton.type = "button";
  hintButton.style.background = "#f4e8cf";
  hintButton.style.color = "#896b37";
  const hint = make("div", "task-hint", lesson.hint);
  hintButton.addEventListener("click", function () {
    hint.classList.toggle("visible");
    hintButton.textContent = hint.classList.contains("visible") ? "ヒントを隠す" : "ヒントを見る";
  });
  task.append(hintButton, hint);
  return task;
}

function createQuiz(lesson) {
  const quiz = make("section", "quiz-card");
  quiz.append(make("div", "quiz-label", "QUICK CHECK"));
  quiz.append(make("h3", "", lesson.quiz.question));
  const options = make("div", "quiz-options");
  const feedback = make("div", "quiz-feedback", "答えを選んでみよう。");
  lesson.quiz.options.forEach(function (option, index) {
    const button = make("button", "quiz-option", option);
    button.type = "button";
    button.addEventListener("click", function () {
      Array.from(options.children).forEach(function (child) {
        child.classList.remove("correct", "wrong");
        child.disabled = true;
      });
      if (index === lesson.quiz.answer) {
        button.classList.add("correct");
        feedback.textContent = "正解！ " + lesson.quiz.explain;
        feedback.className = "quiz-feedback good";
      } else {
        button.classList.add("wrong");
        options.children[lesson.quiz.answer].classList.add("correct");
        feedback.textContent = "おしい！正解も表示したよ。 " + lesson.quiz.explain;
        feedback.className = "quiz-feedback bad";
      }
    });
    options.appendChild(button);
  });
  quiz.append(options, feedback);
  return quiz;
}

function renderLesson(index) {
  currentLesson = index;
  currentView = "lesson";
  const lesson = lessons[index];
  document.getElementById("breadcrumbCurrent").textContent = "LESSON " + String(index + 1).padStart(2, "0");
  pageContent.innerHTML = "";

  const layout = make("div", "lesson-layout");
  const main = make("div", "lesson-main");

  const header = make("header", "lesson-header");
  const kicker = make("div", "lesson-kicker");
  kicker.append(make("span", "pill", "LESSON " + String(index + 1).padStart(2, "0")));
  kicker.append(make("span", "", lesson.level + " · " + lesson.time));
  header.append(kicker, make("h1", "", lesson.title), make("p", "", lesson.subtitle));

  const explanation = make("section", "content-card");
  explanation.append(make("h2", "", ""));
  explanation.querySelector("h2").append(make("span", "", "✦"), document.createTextNode("今回のポイント"));
  addParagraphs(explanation, lesson.paragraphs);
  const tip = make("div", "tip-box");
  tip.append(make("strong", "", "ワンポイント："), document.createTextNode(lesson.tip));
  explanation.appendChild(tip);

  const runner = createCodeRunner(lesson);
  const task = createTask(lesson);
  const quiz = createQuiz(lesson);

  const bottomNav = make("div", "lesson-bottom-nav");
  const prev = make("button", "", "← 前のレッスン");
  prev.type = "button";
  prev.disabled = index === 0;
  prev.addEventListener("click", function () { renderLesson(index - 1); });
  const complete = make("button", "complete-button", completed.includes(index) ? "✓ 完了済み" : "レッスンを完了する ✓");
  complete.type = "button";
  complete.addEventListener("click", function () {
    if (!completed.includes(index)) {
      completed.push(index);
      saveCompleted();
      updateProgress();
      complete.textContent = "✓ 完了済み";
      showToast("レッスン " + (index + 1) + " を完了！");
    } else {
      showToast("このレッスンは完了済みだよ");
    }
  });
  const next = make("button", "", index === lessons.length - 1 ? "最初に戻る ↺" : "次のレッスン →");
  next.type = "button";
  next.addEventListener("click", function () {
    if (index === lessons.length - 1) renderHome();
    else renderLesson(index + 1);
  });
  bottomNav.append(prev, complete, next);

  main.append(header, explanation, runner, task, quiz, bottomNav);

  const aside = make("aside", "lesson-side-panel");
  const progressCard = make("section", "side-panel-card");
  progressCard.append(make("h3", "", "コースの進捗"));
  const number = make("div", "lesson-progress-number", completed.length + " ");
  number.append(make("small", "", "/ " + lessons.length + " 完了"));
  const progressTrack = make("div", "side-progress-track");
  const progressFill = make("span", "");
  progressFill.style.width = progressPercent() + "%";
  progressTrack.appendChild(progressFill);
  progressCard.append(number, progressTrack, make("p", "", "自分のペースで進めよう。"));
  const tocCard = make("section", "side-panel-card");
  tocCard.append(make("h3", "", "このレッスン"));
  const toc = make("nav", "side-toc");
  [["#lesson-explain", "今回のポイント"], ["#code-editor", "コードを実行"], ["#task", "練習してみよう"], ["#quiz", "ミニ問題"]].forEach(function (item) {
    const link = make("a", "", item[1]);
    link.href = item[0];
    toc.appendChild(link);
  });
  tocCard.appendChild(toc);
  const hintCard = make("section", "side-panel-card");
  hintCard.append(make("h3", "", "覚えておこう 💡"));
  hintCard.append(make("p", "", "コードは間違えても大丈夫。エラーを読んで、少しずつ直していこう。"));
  aside.append(progressCard, tocCard, hintCard);

  explanation.id = "lesson-explain";
  task.id = "task";
  quiz.id = "quiz";
  layout.append(main, aside);
  pageContent.append(layout, makeFooter());
  renderSidebar();
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("brandHome").addEventListener("click", function (event) {
  event.preventDefault();
  renderHome();
});
document.getElementById("homeNav").addEventListener("click", renderHome);
document.getElementById("allLessonsNav").addEventListener("click", renderAllLessons);
document.getElementById("menuToggle").addEventListener("click", function () {
  sidebar.classList.toggle("open");
});
document.addEventListener("click", function (event) {
  if (window.innerWidth <= 850 && sidebar.classList.contains("open")) {
    if (!sidebar.contains(event.target) && !document.getElementById("menuToggle").contains(event.target)) {
      sidebar.classList.remove("open");
    }
  }
});

bindHomeButtons();
renderSidebar();
