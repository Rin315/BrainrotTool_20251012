// ========== エターナルマシン（通常）の排出確率 ==========
// 2026/12/11 更新：シート「Steal the Brainrot - Leaks」の Eternal Machine（NORMAL）表より。
// 合計値（K/s）が「range」の範囲のときの排出確率。合計 1500 以下では何も出ない。
const monsterProbabilityRules = [
    {
        range: "1501〜3000",
        threshold: 3000,
        monsters: [
            { id: "pothotspot", percent: 65 },
            { id: "itigokinnniku", percent: 25 },
            { id: "wanihikouki", percent: 10 }
        ]
    },
    {
        range: "3001〜4000",
        threshold: 4000,
        monsters: [
            { id: "pothotspot", percent: 50 },
            { id: "itigokinnniku", percent: 35 },
            { id: "wanihikouki", percent: 10 },
            { id: "cacasito", percent: 5 }
        ]
    },
    {
        range: "4001〜5000",
        threshold: 5000,
        monsters: [
            { id: "pothotspot", percent: 30 },
            { id: "itigokinnniku", percent: 25 },
            { id: "wanihikouki", percent: 25 },
            { id: "cacasito", percent: 20 }
        ]
    },
    {
        range: "5001〜6500",
        threshold: 6500,
        monsters: [
            { id: "pothotspot", percent: 25 },
            { id: "itigokinnniku", percent: 25 },
            { id: "wanihikouki", percent: 25 },
            { id: "cacasito", percent: 25 }
        ]
    },
    {
        range: "6501〜8000",
        threshold: 8000,
        monsters: [
            { id: "pothotspot", percent: 5 },
            { id: "itigokinnniku", percent: 25 },
            { id: "wanihikouki", percent: 35 },
            { id: "cacasito", percent: 30 },
            { id: "nomychari", percent: 5 }
        ]
    },
    {
        range: "8001〜10000",
        threshold: 10000,
        monsters: [
            { id: "itigokinnniku", percent: 25 },
            { id: "wanihikouki", percent: 30 },
            { id: "cacasito", percent: 35 },
            { id: "nomychari", percent: 10 }
        ]
    },
    {
        range: "10001〜12000",
        threshold: 12000,
        monsters: [
            { id: "itigokinnniku", percent: 20 },
            { id: "wanihikouki", percent: 25 },
            { id: "cacasito", percent: 35 },
            { id: "nomychari", percent: 20 }
        ]
    },
    {
        range: "12001〜16000",
        threshold: 16000,
        monsters: [
            { id: "wanihikouki", percent: 20 },
            { id: "cacasito", percent: 40 },
            { id: "nomychari", percent: 35 },
            { id: "chinpanking", percent: 5 }
        ]
    },
    {
        range: "16001〜20000",
        threshold: 20000,
        monsters: [
            { id: "wanihikouki", percent: 10 },
            { id: "cacasito", percent: 35 },
            { id: "nomychari", percent: 45 },
            { id: "chinpanking", percent: 10 }
        ]
    },
    {
        range: "20001〜25000",
        threshold: 25000,
        monsters: [
            { id: "nomychari", percent: 40 },
            { id: "chinpanking", percent: 42 },
            { id: "wanitrack", percent: 13 },
            { id: "cabritos", percent: 5 }
        ]
    },
    {
        range: "25001〜30000",
        threshold: 30000,
        monsters: [
            { id: "nomychari", percent: 36 },
            { id: "chinpanking", percent: 40 },
            { id: "wanitrack", percent: 17 },
            { id: "cabritos", percent: 7 }
        ]
    },
    {
        range: "30001〜35000",
        threshold: 35000,
        monsters: [
            { id: "nomychari", percent: 33 },
            { id: "chinpanking", percent: 38 },
            { id: "wanitrack", percent: 19 },
            { id: "cabritos", percent: 10 }
        ]
    },
    {
        range: "35001〜40000",
        threshold: 40000,
        monsters: [
            { id: "nomychari", percent: 30 },
            { id: "chinpanking", percent: 36 },
            { id: "wanitrack", percent: 21 },
            { id: "cabritos", percent: 13 }
        ]
    },
    {
        range: "40001〜45000",
        threshold: 45000,
        monsters: [
            { id: "nomychari", percent: 25 },
            { id: "chinpanking", percent: 33 },
            { id: "wanitrack", percent: 21 },
            { id: "cabritos", percent: 15 },
            { id: "gorgon", percent: 6 }
        ]
    },
    {
        range: "45001〜55000",
        threshold: 55000,
        monsters: [
            { id: "nomychari", percent: 21 },
            { id: "chinpanking", percent: 32 },
            { id: "wanitrack", percent: 23 },
            { id: "cabritos", percent: 16 },
            { id: "gorgon", percent: 6 },
            { id: "croissa", percent: 1.5 },
            { id: "tiramis", percent: 0.5 }
        ]
    },
    {
        range: "55001〜65000",
        threshold: 65000,
        monsters: [
            { id: "nomychari", percent: 12 },
            { id: "chinpanking", percent: 29 },
            { id: "wanitrack", percent: 27 },
            { id: "cabritos", percent: 22 },
            { id: "gorgon", percent: 7 },
            { id: "croissa", percent: 2.5 },
            { id: "tiramis", percent: 0.5 }
        ]
    },
    {
        range: "65001〜80000",
        threshold: 80000,
        monsters: [
            { id: "chinpanking", percent: 26 },
            { id: "wanitrack", percent: 32 },
            { id: "cabritos", percent: 29 },
            { id: "gorgon", percent: 8 },
            { id: "croissa", percent: 3 },
            { id: "tiramis", percent: 1.5 },
            { id: "tralaledon", percent: 0.5 }
        ]
    },
    {
        range: "80001〜100000",
        threshold: 100000,
        monsters: [
            { id: "wanitrack", percent: 30 },
            { id: "cabritos", percent: 48.5 },
            { id: "gorgon", percent: 12 },
            { id: "croissa", percent: 5 },
            { id: "tiramis", percent: 2.5 },
            { id: "tralaledon", percent: 1.5 },
            { id: "shipship", percent: 0.5 }
        ]
    },
    {
        range: "100001〜130000",
        threshold: 130000,
        monsters: [
            { id: "wanitrack", percent: 27 },
            { id: "cabritos", percent: 47.5 },
            { id: "gorgon", percent: 13 },
            { id: "croissa", percent: 6 },
            { id: "tiramis", percent: 3 },
            { id: "tralaledon", percent: 1.5 },
            { id: "shipship", percent: 1 },
            { id: "duocavallo", percent: 0.5 },
            { id: "lasuper", percent: 0.5 }
        ]
    },
    {
        range: "130001〜",
        threshold: Infinity,
        monsters: [
            { id: "wanitrack", percent: 23 },
            { id: "cabritos", percent: 47 },
            { id: "gorgon", percent: 15 },
            { id: "croissa", percent: 7 },
            { id: "tiramis", percent: 3.5 },
            { id: "tralaledon", percent: 2 },
            { id: "shipship", percent: 1.2 },
            { id: "duocavallo", percent: 0.7 },
            { id: "lasuper", percent: 0.6 }
        ]
    }
];

// ========== 条件付きモンスター置換ルール ==========
// selectedId: 選択されたモンスターのID
// minCount: 最低何体選択されている必要があるか
// replacements: { 置換元ID: 置換先ID } — 同じIDに置換された場合は自動で1つにまとまる
const monsterReplacementRules = [
    // 67 を2体入れると Nooo My Bicicleteira の枠が Los 67 になる
    {
        selectedId: "67",
        minCount: 2,
        replacements: { "nomychari": "los67" }
    },
    // Chimpanzini Kingini を入れると Tractoro Dinosauro の枠が Los Chimpanzini Princinis になる
    {
        selectedId: "chinpanking",
        minCount: 1,
        replacements: { "wanitrack": "lostinpan" }
    }
];

// ========== 条件付きルール全体置換（現在は未使用） ==========
const monsterRuleOverrides = [];

// ========== 条件付きの確率アップ・追加 ==========
// selectedIds の中から合計 minCount 体以上選ぶと、id の確率を percent にする（無ければ追加）。
// 増えた分は、その段の中でいちばん価値の低いモンスターから引く。
const monsterBoostRules = [
    // Bearini Plammini Guardini / Garbagzilla / Tiramisubmarini / Cannelloni Dragoni のうち2体で La Superior Combinacion が 2%
    { selectedIds: ["pinkkuma", "track", "tiramis", "doragon"], minCount: 2, id: "lasuper", percent: 2 },
    // Gigalitraktos Spidorobos を入れると Los Gigalitraktos が 1% で出る
    { selectedIds: ["gigalitraktos"], minCount: 1, id: "losgigalitraktos", percent: 1 },
    // Tractoro Dinosauro を3体入れると Los Tractoritos が 1% で出る
    { selectedIds: ["wanitrack"], minCount: 3, id: "lostractoritos", percent: 1 }
];
