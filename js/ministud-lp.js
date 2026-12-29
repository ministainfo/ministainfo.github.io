// 広告用 LP（lp.html）の1問。UTM の引き継ぎと追従ボタンは ministud-public.js が受け持つ。
(function () {
    'use strict';

    // どの位置の登録ボタンが押されたか（冒頭 / 最後 / スマホの追従）。
    document.querySelectorAll('a.lp-btn').forEach(function (link) {
        link.addEventListener('click', function () {
            if (typeof window.gtag !== 'function') return;
            window.gtag('event', 'lp_cta_click', {
                cta_position: link.closest('.ms-hero-actions') ? 'hero' : link.closest('.ms-sticky-cta') ? 'sticky' : 'final',
                lp_variant: document.documentElement.getAttribute('data-v'),
                transport_type: 'beacon'
            });
        });
    });

    // 講義 tv2-01 の1問目。正解と説明は academy/src/data/lectures/v2/generated.js に合わせる。
    var ANSWER = 'C';
    var WHY = {
        A: 'For example は例を出す言葉です。後ろは、前の具体例ではありません。',
        B: 'However は逆接です。前と後ろは、逆向きではありません。',
        D: 'Similarly は並べる言葉です。後ろは、前の結果です。'
    };
    var quiz = document.getElementById('quiz');
    var result = document.getElementById('result');
    var blank = document.getElementById('blank');
    if (!quiz || !result || !blank) return;
    var buttons = quiz.querySelectorAll('button[data-k]');

    function line(tag, text) {
        var el = document.createElement(tag);
        el.textContent = text;
        result.appendChild(el);
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            var picked = button.getAttribute('data-k');
            var ok = picked === ANSWER;
            buttons.forEach(function (b) {
                var key = b.getAttribute('data-k');
                b.setAttribute('aria-disabled', 'true');
                b.disabled = true;
                b.classList.add(key === ANSWER ? 'right' : 'out');
                if (key === picked) b.classList.add('picked');
            });
            blank.textContent = 'As a result';
            blank.classList.add('filled');
            line('strong', ok ? '正解です。' : '正解は C、As a result です。');
            if (!ok) line('p', WHY[picked]);
            line('p', '「赤が見えない」から「赤い花が少ない」。原因と結果の関係です。選択肢を見る前にこの関係を言えると、迷わず選べます。');
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'lp_question_answer', {
                    correct: ok ? 'yes' : 'no',
                    lp_variant: document.documentElement.getAttribute('data-v')
                });
            }
        }, { once: true });
    });
}());
