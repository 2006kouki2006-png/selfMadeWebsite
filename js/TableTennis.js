// ラバーの種類と特徴へスクロール
const aboutRubber = document.querySelector('.about-rubber');
const TypeOfRubber = document.querySelector('.Type-of-rubber');


// トップに戻る スクロール
const returnToTop = document.querySelector('.return-to-top');

// 下にスクロール
aboutRubber.addEventListener('click', () => {
    TypeOfRubber.scrollIntoView({ behavior: 'smooth' });
});



// シェークハンドの画像 画面が来たら下からのアニメーション
const racketsUpwaardImg = document.querySelectorAll('.rackets-upward-img');
const showRacketsUpwaardImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視 target
const racketsUpwaardImgObserver = new IntersectionObserver(showRacketsUpwaardImg);

// 監視対象
racketsUpwaardImgObserver.observe(document.querySelector('.shake-hand img'));


// ペンホルダー 画面が来たら下からのアニメーション
const penHolderImg = document.querySelector('.pen-holder-img');
const showPenHolderImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視 target
const penHolderImgObserver = new IntersectionObserver(showPenHolderImg);

// 監視対象
penHolderImgObserver.observe(document.querySelector('.pen-holder-img'));

// 中国式ペン
const chineseStylePenImg = document.querySelector('.chinese-style-pen img');
const showchineseStylePenImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視 target
const chineseStyleObserver = new IntersectionObserver(showchineseStylePenImg);

// 監視対象
chineseStyleObserver.observe(document.querySelector('.chinese-style-pen img'));


// カラーラバー 下から上へ
const colorRubberImgOne = document.querySelector('.color-rubber-img1');
const showColorRubberImgOne = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視 target
const colorRubberObserver = new IntersectionObserver(showColorRubberImgOne);

// 監視対象
colorRubberObserver.observe(document.querySelector('.color-rubber-img1'));


// 裏ソフトのアニメーション
const softBackImgs = document.querySelectorAll('.soft-back-img');
const showSoftBackImgs = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視対象
const softBackImgsObserver = new IntersectionObserver(showSoftBackImgs);
// 監視する要素を取得
softBackImgsObserver.observe(document.querySelector('.soft-back-img'));


// 表ソフト アニメーション
const tableSoftImg = document.querySelectorAll('.table-soft-img');
const showTableSoftImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視 target
const tableSoftImgObserver = new IntersectionObserver(showTableSoftImg);

// 監視対象
tableSoftImgObserver.observe(document.querySelector('.table-soft-img'));


// アンチソフト アニメーション
const antiSoftBackImg = document.querySelectorAll('.anti-soft-back-img');
const showAntiSoftBackImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視
const antiSoftBackImgObserver = new IntersectionObserver(showAntiSoftBackImg);

// 監視対象
antiSoftBackImgObserver.observe(document.querySelector('.anti-soft-back-img'));


// 粒高ラバー アニメーション
const grainHeihgtImg = document.querySelector('.grain-height-img');
const showGrainHeightImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

const grainHeihgtImgObserver = new IntersectionObserver(showGrainHeightImg);
grainHeihgtImgObserver.observe(document.querySelector('.grain-height-img'));

// ノーマルボールのアニメーション
const practiceBallTwo = document.querySelectorAll('.practice-ball2');
const showPracticeBallTwo = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視対象
const practiceBallTwoObserver = new IntersectionObserver(showPracticeBallTwo);
practiceBallTwoObserver.observe(document.querySelector('.practice-ball2'));


// ボールと実戦で活用できることへスクロール
const ballAndUseInActualGames = document.querySelector('.ball-and-use-in-actual-games');
const ballAndRacketImg = document.querySelector('.ball-and-racket-img');

// 下にスクロール
ballAndUseInActualGames.addEventListener('click', () => {
    ballAndRacketImg.scrollIntoView({ behavior: 'smooth' });
});


// 3スターボールのアニメーション
const threeStarBallAndFourTeenBall = document.querySelector('.threeStar-ball-and-fourTeen-ball');
const showThreeStarBallAndFourTeenBall = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 3rem', 0],
            },
                {
                    duration: 1000,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視対象
const threeStarBallAndFourTeenBallObserver = new IntersectionObserver(showThreeStarBallAndFourTeenBall);
threeStarBallAndFourTeenBallObserver.observe(document.querySelector('.threeStar-ball-and-fourTeen-ball'));


// ドライブ 下から上へ
const driveImg1 = document.querySelector('.drive-img1');
const showDriveImg1 = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['0 5rem', 0],
            },
                {
                    duration: 500,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

const driveImg1Observer = new IntersectionObserver(showDriveImg1);
driveImg1Observer.observe(driveImg1);

//ツッツキ 右上から左下へ
const tsutsukiImg1 = document.querySelectorAll('.tsutsuki-img1');
const showTsutsukiImg1 = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['5rem -5rem', 0],
            },
                {
                    duration: 500,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

// 監視対象
const tsutsukiImg1Observer = new IntersectionObserver(showTsutsukiImg1);
tsutsukiImg1Observer.observe(document.querySelector('.tsutsuki-img1'));


// サイドスピン 左上から右下へ
const sideSpinImg1 = document.querySelector('#side-spin-img1');
const showSideSpinImg1 = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['-5rem -5rem', 0],
            },
                {
                    duration: 500,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

const sideSpinImg1Observer = new IntersectionObserver(showSideSpinImg1);
sideSpinImg1Observer.observe(sideSpinImg1);

// スマッシュ 右上から左下
const smashImg = document.querySelectorAll('.smash-img1');
const showSmashImg = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.animate({
                opacity: [0, 1],
                translate: ['3rem -5rem', 0],
            },
                {
                    duration: 500,
                    fill: 'forwards',
                },
            );
            obs.unobserve(entry.target);
        };
    });
};

const smashImgObserver = new IntersectionObserver(showSmashImg);
smashImgObserver.observe(document.querySelector('.smash-img1'));


// トップに戻るスクロール
returnToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
});