const images = [
    { id: 'fishini', src: './img/fishini.png', name: 'フィッシーニボッシーニ', value: 0, rarity: 'Common' },
    { id: 'lirili', src: './img/lirili.png', name: 'リリリラリラ', value: 0, rarity: 'Common' },
    { id: 'timcheese', src: './img/timcheese.png', name: 'チムチーズ', value: 0, rarity: 'Common' },
    { id: 'fluri', src: './img/fluri.png', name: 'フルリハルラ(サングラスペンギン)', value: 0, rarity: 'Common' },
    { id: 'penguino', src: './img/penguino.png', name: 'ペンギーノココシン', value: 0, rarity: 'Common' },
    { id: 'svinina', src: './img/svinina.png', name: '爆弾豚', value: 0, rarity: 'Common' },
    { id: 'pipikiwi', src: './img/pipikiwi.png', name: 'ピピキウイ', value: 0, rarity: 'Common' },
    { id: 'pipiavo', src: './img/pipiavo.png', name: 'ピピアボカド', value: 0, rarity: 'Common' },
    { id: 'trippitroppi', src: './img/trippitroppi.png', name: 'トリッピトロッピ', value: 0, rarity: 'Common' },
    { id: 'tung3', src: './img/tung3.png', name: 'タンタンタン', value: 0, rarity: 'Common' },
    { id: 'gangster', src: './img/gangster.png', name: 'ギャングスター', value: 0, rarity: 'Common' },
    { id: 'boneca', src: './img/boneca.png', name: 'タイヤ', value: 0, rarity: 'Common' },
    { id: 'pipicorni', src: './img/pipicorni.png', name: 'とうもろこし', value: 0, rarity: 'Common' },
    { id: 'ta4', src: './img/ta4.png', name: 'タタタタサフー', value: 0, rarity: 'Common' },
    { id: 'burballoni', src: './img/burballoni.png', name: 'スイカカピバラ', value: 0, rarity: 'Common' },
    { id: 'pipipoteto', src: './img/pipipoteto.png', name: 'ピピポテト', value: 0, rarity: 'Common' },
    { id: 'cappuccinoasa', src: './img/cappuccinoasa.png', name: 'カプチーノアサシーノ', value: 0, rarity: 'Common' },
    { id: 'brrbrr', src: './img/brrbrr.png', name: 'ブルーブルーパタピン', value: 0, rarity: 'Common' },
    { id: 'trulimero', src: './img/trulimero.png', name: 'トロリメーロトロリチーナ', value: 0, rarity: 'Common' },
    { id: 'banananita', src: './img/banananita.png', name: 'バナナイルカ', value: 0, rarity: 'Common' },
    { id: 'loslirili', src: './img/loslirili.png', name: 'ロス象', value: 0, rarity: 'Common' },
    { id: 'salamino', src: './img/salamino.png', name: 'サラミーロペンギン', value: 0, rarity: 'Common' },
    { id: 'trictrac', src: './img/trictrac.png', name: 'トリックトラックバナブーム', value: 0, rarity: 'Common' },
    { id: 'lostung', src: './img/lostung.png', name: 'ロスタンタン', value: 0, rarity: 'Common' },
    { id: 'tukanno', src: './img/tukanno.png', name: 'ツカンノバナナ(鳥)', value: 0, rarity: 'Common' },
    { id: 'bluberrinni', src: './img/bluberrinni.png', name: 'ブルーベリー', value: 0, rarity: 'Common' },
    { id: 'spijuniro', src: './img/spijuniro.png', name: 'ペンギン', value: 0, rarity: 'Common' },
    { id: 'penginzukini', src: './img/penginzukini.png', name: 'ズッキーニペンギン', value: 0, rarity: 'Common' },
    { id: 'blueberry', src: './img/blueberry.png', name: 'ブルーベリー豚', value: 0, rarity: 'Common' },
    { id: 'gingobalo', src: './img/gingobalo.png', name: 'リンゴ豚', value: 0, rarity: 'Common' },
    { id: 'burbalona', src: './img/burbalona.png', name: 'バーバローナ', value: 0, rarity: 'Common' },
    { id: 'chimpanzini', src: './img/chimpanzini.png', name: 'チンパンジーバナナ', value: 0, rarity: 'Common' },
    { id: 'ballerina', src: './img/ballerina.png', name: 'バレリーナカプチーノ', value: 0, rarity: 'Common' },
    { id: 'chef', src: './img/chef.png', name: 'シェフカタブラ', value: 0, rarity: 'Common' },
    { id: 'glorbo', src: './img/glorbo.png', name: 'スイカワニ', value: 0, rarity: 'Common' },
    { id: 'cacto', src: './img/cacto.png', name: 'サボテンカバ', value: 0, rarity: 'Common' },
    { id: 'ballerinolo', src: './img/ballerinolo.png', name: 'バレリーナムキムキ', value: 0, rarity: 'Common' },
    { id: 'leru', src: './img/leru.png', name: 'レルレルレルレ', value: 0, rarity: 'Common' },
    { id: 'bambinic', src: './img/bambinic.png', name: 'クロワッサンキツネ', value: 0, rarity: 'Common' },
    { id: 'france', src: './img/france.png', name: 'フランシスコ(メガネブロッコリー)', value: 0, rarity: 'Common' },
    { id: 'zibra', src: './img/zibra.png', name: 'スイカシマウマ', value: 0, rarity: 'Common' },
    { id: 'bambu', src: './img/bambu.png', name: '竹ぶた', value: 0, rarity: 'Common' },
    { id: 'mangolini', src: './img/mangolini.png', name: 'マンゴー鳥', value: 0, rarity: 'Common' },
    { id: 'lamplamp', src: './img/lamplamp.png', name: '電球サフール', value: 0, rarity: 'Common' },
    { id: 'tako', src: './img/tako.png', name: 'たこ', value: 0, rarity: 'Common' },
    { id: 'leoraion', src: './img/leoraion.png', name: 'サボテンライオン', value: 0, rarity: 'Common' },
    { id: 'zoubanana', src: './img/zoubanana.png', name: '象バナナ', value: 0, rarity: 'Common' },
    { id: 'avocadsika', src: './img/avocadsika.png', name: 'アボカド鹿', value: 0, rarity: 'Common' },
    { id: 'paindoragon', src: './img/paindoragon.png', name: 'パインドラゴン', value: 0, rarity: 'Common' },
    // Mythic
    { id: 'frigo', src: './img/frigo.png', name: 'フリゴカメロ', value: 0, rarity: 'Common' },
    { id: 'orangutini', src: './img/orangutini.png', name: 'パイナップルゴリラ', value: 0, rarity: 'Common' },
    { id: 'bambardiro', src: './img/bambardiro.png', name: 'ボンバラティーノクロコディーノ', value: 0, rarity: 'Common' },
    { id: 'bombombini', src: './img/bombombini.png', name: 'ボンボンビーニグシン', value: 0, rarity: 'Common' },
    { id: 'gorillo', src: './img/gorillo.png', name: 'スイカゴリラ', value: 0, rarity: 'Common' },
    { id: 'sigma', src: './img/sigma.png', name: 'シグマボーイ', value: 0, rarity: 'Common' },
    { id: 'matteo', src: './img/matteo.png', name: 'マテヨー', value: 0, rarity: 'Common' },
    { id: 'losspi', src: './img/losspi.png', name: 'ロスひよこ', value: 0, rarity: 'Common' },
    { id: 'rhino', src: './img/rhino.png', name: 'トースターサイ', value: 0, rarity: 'Common' },
    { id: 'ganganze', src: './img/ganganze.png', name: 'ガンガンゼーニ', value: 0, rarity: 'Common' },
    { id: 'te3', src: './img/te3.png', name: 'テテテサフー(合成限定)', value: 0, rarity: 'Common' },
    { id: 'hanabi', src: './img/hanabi.png', name: '花火', value: 0, rarity: 'Common' },
    { id: 'strawberre', src: './img/strawberre.png', name: 'ストロベリーフラミンゴ', value: 0, rarity: 'Common' },
    { id: 'elefantino', src: './img/elefantino.png', name: '冷蔵庫ゾウ', value: 0, rarity: 'Common' },
    { id: 'to3', src: './img/to3.png', name: 'トトトサフー(細長いやつ)', value: 0, rarity: 'Common' },
    { id: 'yakanzou', src: './img/yakanzou.png', name: 'やかん象', value: 0, rarity: 'Common' },
    { id: 'antonio', src: './img/antonio.png', name: 'アントニオー', value: 0, rarity: 'Common' },//アントニオ
    { id: 'suikakaba', src: './img/suikakaba.png', name: 'スイカカバ', value: 0, rarity: 'Common' },
    { id: 'girafa', src: './img/girafa.png', name: 'スイカキリン', value: 0, rarity: 'Common' },
    { id: 'mypepper', src: './img/mypepper.png', name: 'マイペッパーミント(クリスマス合成限定)', value: 0, rarity: 'Common' },
    { id: 'perochello', src: './img/perochello.png', name: 'レモン鳥(グランデラッキーロット)', value: 0, rarity: 'Common' },
    { id: 'tang', src: './img/tang.png', name: 'タンタンタンカラタン', value: 0, rarity: 'Common' },
    { id: 'mythicgorira', src: './img/avocadogorira.png', name: 'アボカドゴリラ', value: 0, rarity: 'Common' },//謎mythic
    { id: 'patapimus', src: './img/patapimus.png', name: '戦士', value: 0, rarity: 'Common' },
    { id: 'tirilikalika', src: './img/tirilikalika.png', name: '室外機ニワトリ', value: 0, rarity: 'Common' },//室外機
    { id: 'santonio', src: './img/santonio.png', name: 'サントニオー(クリスマス合成限定)', value: 0, rarity: 'Common' },
    { id: 'losmateo', src: './img/losmateo.png', name: 'ロスマテオ', value: 0, rarity: 'Common' }, //ロスマテオ
    { id: 'lossiguma', src: './img/lossiguma.png', name: 'ロスシグマ', value: 0, rarity: 'Common' }, //ロスシグマ
    { id: 'taka', src: './img/taka.png', name: 'タカ', value: 0, rarity: 'Common' },
    { id: 'box', src: './img/hako.png', name: 'レンガ(合成限定)', value: 0, rarity: 'Common' }, //箱
    { id: 'goriraalto', src: './img/goriraalto.png', name: 'ミャクミャクゴリラ', value: 0, rarity: 'Common' },

    //　Brainrot Got
    { id: 'cocofanto', src: './img/cocofanto.png', name: 'ココファント', value: 10, rarity: 'BrainrotGot' },
    { id: 'tob', src: './img/tob.png', name: 'トットビ', value: 25, rarity: 'BrainrotGot' },
    { id: 'tralalero', src: './img/tralalero.png', name: 'トララ', value: 50, rarity: 'BrainrotGot' },
    { id: 'Odin', src: './img/Odin.png', name: 'オディンディン', value: 75, rarity: 'BrainrotGot' },
    { id: 'sabotensame', src: './img/sabotensame.png', name: 'サメサボテン', value: 80, rarity: 'BrainrotGot' },
    { id: 'chache', src: './img/chache.png', name: '机', value: 80, rarity: 'BrainrotGot' },//机
    { id: 'Espressona', src: './img/Espressona.png', name: 'エスプレッソ', value: 90, rarity: 'BrainrotGot' },
    { id: 'lavaca', src: './img/lavaca.png', name: 'ラバッカ', value: 100, rarity: 'BrainrotGot' },
    { id: 'centralu', src: './img/centralu.png', name: '発電所', value: 105, rarity: 'BrainrotGot' },
    { id: 'ecco', src: './img/ecco.png', name: 'ウマオルガン', value: 110, rarity: 'BrainrotGot' },
    { id: 'losvaguitas', src: './img/losvaguitas.png', name: 'ロスラバッカ(合成限定)', value: 115, rarity: 'BrainrotGot' },
    { id: 'bulbito', src: './img/bulbito.png', name: 'ボルビトバンビートトラックリート', value: 120, rarity: 'BrainrotGot' },
    { id: 'banana', src: './img/banana.png', name: 'サングラスバナナ', value: 125, rarity: 'BrainrotGot' },
    { id: 'chillin', src: './img/chillin.png', name: 'チリンチリン', value: 130, rarity: 'BrainrotGot' },
    { id: 'trippi', src: './img/trippi.png', name: 'ピラニア', value: 130, rarity: 'BrainrotGot' },//ピラニア
    { id: 'brri', src: './img/brri.png', name: 'ブリブリ戦士', value: 135, rarity: 'BrainrotGot' },
    { id: 'ciocco', src: './img/ciocco.png', name: 'チョコレートパンチョンチョーニ', value: 140, rarity: 'BrainrotGot' },
    { id: 'brrestrh', src: './img/brrestrh.png', name: 'ジュース', value: 145, rarity: 'BrainrotGot' },
    { id: 'torrtuginni', src: './img/torrtuginni.png', name: 'トゲゾー', value: 150, rarity: 'BrainrotGot' },
    { id: 'losbros', src: './img/losbros.png', name: 'ロスブロス', value: 155, rarity: 'BrainrotGot' },
    { id: 'bim', src: './img/bim.png', name: 'ビムビム', value: 157, rarity: 'BrainrotGot' },
    { id: 'bambini', src: './img/bambini.png', name: 'バンビーニ戦車', value: 160, rarity: 'BrainrotGot' },
    { id: 'jiqi', src: './img/jiqi.png', name: '時計', value: 165, rarity: 'BrainrotGot' },//時計
    { id: 'hoccci', src: './img/hoccci.png', name: 'ケーキ(クリスマス合成限定)', value: 167, rarity: 'BrainrotGot-' },
    { id: 'los', src: './img/los.png', name: 'ロスワニ', value: 170, rarity: 'BrainrotGot' },
    { id: 'agarrini', src: './img/agarrini.png', name: 'スコップ', value: 175, rarity: 'BrainrotGot' },//スコップ
    { id: 'alessio', src: './img/alessio.png', name: 'アレシオー', value: 180, rarity: 'BrainrotGot' },
    { id: 'iruka', src: './img/iruka.png', name: 'イルカ', value: 185, rarity: 'BrainrotGot' },
    { id: 'karkerkar', src: './img/karkerkar.png', name: 'イス', value: 190, rarity: 'BrainrotGot' },
    { id: 'tomato', src: './img/tomato.png', name: 'トマト', value: 195, rarity: 'BrainrotGot' },
    { id: 'piccionetama', src: './img/piccionetama.png', name: 'ハト女', value: 200, rarity: 'BrainrotGot' },
    { id: 'popcon', src: './img/popcon.png', name: 'ポップコーンチャリ', value: 205, rarity: 'BrainrotGot' },
    { id: 'iipiccione', src: './img/iipiccione.png', name: 'ムキムキハト', value: 210, rarity: 'BrainrotGot' },
    { id: 'nomypresent', src: './img/nomypresent.png', name: 'ノーマイプレゼント(クリスマス合成限定)', value: 215, rarity: 'BrainrotGot-' },
    { id: 'jobjobjob', src: './img/jobjobjob.png', name: 'ジョブジョブ', value: 220, rarity: 'BrainrotGot' },//Job
    { id: 'lassis', src: './img/lassis.png', name: 'ラスシス', value: 230, rarity: 'BrainrotGot' },//姉妹
    { id: 'cup', src: './img/cup.png', name: 'カップ', value: 235, rarity: 'BrainrotGot' },//カップ
    { id: 'iimastodontico', src: './img/iimastodontico.png', name: 'テレビサッカー', value: 240, rarity: 'BrainrotGot' },//テレビサッカー
    { id: 'loschristmas', src: './img/loschristmas.png', name: 'ロスクリスマス(クリスマス合成限定)', value: 245, rarity: 'BrainrotGot-' },
    { id: 'malame', src: './img/malame.png', name: 'マラメアラメ', value: 250, rarity: 'BrainrotGot' },
    { id: 'tougyu', src: './img/tougyu.png', name: '闘牛(合成限定)', value: 255, rarity: 'BrainrotGot' },
    { id: 'hebi', src: './img/hebi.png', name: 'ヘビ', value: 260, rarity: 'BrainrotGot' },
    { id: 'belugelo', src: './img/belugelo.png', name: 'ベルーガ', value: 270, rarity: 'BrainrotGot' },
    { id: 'bellaca', src: './img/bellaca.png', name: 'クリスマス犬(クリスマス合成限定)', value: 275, rarity: 'BrainrotGot-' },
    { id: 'yama', src: './img/yama.png', name: '富士山', value: 280, rarity: 'BrainrotGot' },
    { id: 'puropera', src: './img/puropera.png', name: 'プロペラ', value: 290, rarity: 'BrainrotGot' },
    { id: 'miss', src: './img/miss.png', name: 'ロケット', value: 300, rarity: 'BrainrotGot' },//ロケット
    { id: 'suikahana', src: './img/suikahana.png', name: 'スイカ花', value: 350, rarity: 'BrainrotGot' },

    //　Secret（2026/12/11 シート「Steal the Brainrot - Leaks」11/28版に合わせて更新）
    { id: 'lostralaletitos', src: './img/lostralaletitos.png', name: 'ロストララ男', value: 375, rarity: 'Secret' },
    { id: 'trenostruzzo', src: './img/trenostruzzo.png', name: '汽車鳥', value: 450, rarity: 'Secret' },
    { id: 'peely', src: './img/peely.png', name: 'ピーリー', value: 500, rarity: 'Secret' },
    { id: 'pakrah', src: './img/pakrah.png', name: 'えんぴつ', value: 500, rarity: 'Secret' },
    { id: 'losjob', src: './img/losjob.png', name: 'ロスジョブ', value: 700, rarity: 'Secret' },
    { id: 'Babel', src: './img/babel.png', name: 'アンパリーバベル', value: 750, rarity: 'Secret' },
    { id: 'orcalero', src: './img/orcalero.png', name: 'オルカ', value: 1000, rarity: 'Secret' },
    { id: '14', src: './img/14.png', name: '14', value: 1400, rarity: 'Secret-' },
    { id: 'frog', src: './img/frog.png', name: 'カエル', value: 1500, rarity: 'Secret' },
    { id: 'pothotspot', src: './img/pothotspot.png', name: '骨', value: 2000, rarity: 'Secret' },
    { id: 'ketchuru', src: './img/ketchuru.png', name: 'ケチュマチュ', value: 2000, rarity: 'Secret' },
    { id: '21', src: './img/21.png', name: '21', value: 2100, rarity: 'Secret' },
    { id: 'nomyhotspot', src: './img/nomyhotspot.png', name: 'ノーマイ', value: 2500, rarity: 'Secret' },
    { id: 'elf3', src: './img/elf3.png', name: 'エルフエルフ(クリスマス合成限定)', value: 2700, rarity: 'Secret-' },
    { id: 'kaerukaizoku', src: './img/kaerukaizoku.png', name: '海賊カエル', value: 3000, rarity: 'Secret' },
    { id: 'pirulitoita', src: './img/pirulitoita.png', name: 'ペロペロキャンディー', value: 3500, rarity: 'Secret' },
    { id: '4metori', src: './img/4metori.png', name: '4つ目鳥', value: 3500, rarity: 'Secret' },
    { id: 'iisacro', src: './img/iisacro.png', name: 'ヤギ', value: 4000, rarity: 'Secret' },
    { id: 'bundin', src: './img/bundin.png', name: '筋肉うさぎ（イースターロット）', value: 4000, rarity: 'Secret-' },
    { id: 'turtleman', src: './img/turtleman.png', name: 'タートルマン', value: 4200, rarity: 'Secret' },
    { id: 'itigokinnniku', src: './img/itigokinnniku.JPG', name: '筋肉いちご（合成限定）', value: 4400, rarity: 'Secret' },
    { id: 'chari2', src: './img/chari2.png', name: 'チャリ女', value: 4500, rarity: 'Secret' },
    { id: 'garamarama', src: './img/garamarama.png', name: 'ガラマ', value: 5000, rarity: 'Secret' },
    { id: 'lossanta', src: './img/lossanta.png', name: 'ロスサンタ', value: 5500, rarity: 'Secret' },
    { id: 'rose', src: './img/rose.png', name: '花束', value: 5500, rarity: 'Secret-' },
    { id: 'baiking', src: './img/baiking.png', name: 'バイキング', value: 5500, rarity: 'Secret' },
    { id: 'kaerumahou', src: './img/kaerumahou.JPG', name: 'カエル魔法使い(ForestRot限定)', value: 5600, rarity: 'Secret-' },
    { id: 'clover', src: './img/clover.jpg', name: 'クローバー', value: 5700, rarity: 'Secret' },
    { id: 'legolem', src: './img/legolem.png', name: '合成のロボ', value: 6000, rarity: 'Secret' },
    { id: 'inu', src: './img/inu.png', name: 'カウボーイ犬', value: 6500, rarity: 'Secret' },
    { id: 'wanihikouki', src: './img/wanihikouki.JPG', name: 'わに飛行機（合成限定）', value: 6600, rarity: 'Secret' },
    { id: '67', src: './img/67.png', name: '67', value: 6700, rarity: 'Secret' },
    { id: 'cornball', src: './img/cornball.png', name: 'コーンボール', value: 7000, rarity: 'Secret' },
    { id: 'budouonna', src: './img/budouonna.png', name: 'アセロラ', value: 7500, rarity: 'Secret' },
    { id: 'loshouse', src: './img/loshouse.png', name: 'ロス家', value: 8000, rarity: 'Secret' },
    { id: 'nomyegg', src: './img/nomyegg.png', name: 'ノーマイエッグ（イースターロット）', value: 8000, rarity: 'Secret-' },
    { id: 'Coccoblade', src: './img/Coccoblade.png', name: 'ココブレード', value: 8500, rarity: 'Secret' },
    { id: 'cacasito', src: './img/cacasito.png', name: '人工衛星ハムスター(合成限定)', value: 8500, rarity: 'Secret' },
    { id: 'chicleteira', src: './img/chicleteira.png', name: 'チャリ', value: 9000, rarity: 'Secret' },
    { id: 'lachristmas', src: './img/lachristmas.png', name: 'クリスマスラグランデ(クリスマス合成限定)', value: 9000, rarity: 'Secret-' },
    { id: 'risukensi', src: './img/risu.JPG', name: 'リス剣士(ForestRot限定)', value: 9300, rarity: 'Secret-' },
    { id: 'penginking', src: './img/penginking.png', name: 'ペンギンキング', value: 9500, rarity: 'Secret' },
    { id: 'kirikabu', src: './img/kirikabu.png', name: '切り株', value: 9500, rarity: 'Secret' },
    { id: 'hue', src: './img/hue.JPG', name: 'ホイッスル(BallRot限定)', value: 9700, rarity: 'Secret-' },
    { id: 'lagrande', src: './img/lagrande.png', name: 'ラグランデ', value: 10000, rarity: 'Secret' },
    { id: 'kabuto', src: './img/kabuto.png', name: 'カブト鯉のぼり', value: 10000, rarity: 'Secret' },
    { id: 'sukebokyuuri', src: './img/sukebokyuuri.png', name: 'スケボーキュウリ', value: 10500, rarity: 'Secret' },
    { id: 'lovebear', src: './img/lovebear.png', name: 'ラブベアー', value: 11000, rarity: 'Secret-' },
    { id: 'chikinbanana', src: './img/chikinbanana.png', name: 'にわとりバナナ', value: 11000, rarity: 'Secret' },
    { id: 'wanichari', src: './img/wanichari.JPG', name: 'ワニチャリ(合成限定)', value: 11500, rarity: 'Secret' },
    { id: 'cocobina', src: './img/cocobina.png', name: 'ココブレード女', value: 12000, rarity: 'Secret' },
    { id: 'ninzin', src: './img/ninzin.png', name: 'ニンジン（イースターロット）', value: 12000, rarity: 'Secret-' },
    { id: 'nekotokei', src: './img/nekotokei.png', name: '猫時計', value: 12500, rarity: 'Secret' },
    { id: 'dulduldul', src: './img/dulduldul.png', name: 'サル', value: 13000, rarity: 'Secret' },
    { id: 'nomychari', src: './img/nomychari.png', name: 'ノーマイチャリ(合成限定)', value: 13500, rarity: 'Secret' },
    { id: 'reng', src: './img/reng.png', name: 'バギー', value: 13500, rarity: 'Secret' },
    { id: 'cookipad', src: './img/cookipad.png', name: 'クッキーパット', value: 14000, rarity: 'Secret-' },
    { id: 'WorL', src: './img/worl.png', name: 'WorL', value: 14000, rarity: 'Secret' },
    { id: 'cloverchari', src: './img/cloverchari.jpg', name: 'クローバーチャリ', value: 14500, rarity: 'Secret' },
    { id: 'honeisu', src: './img/honeisu.png', name: '骨椅子', value: 14500, rarity: 'Secret' },
    { id: 'pad', src: './img/pad.png', name: 'ケパット', value: 15000, rarity: 'Secret' },
    { id: 'losgarama', src: './img/losgarama.png', name: 'ロスガラマ', value: 15000, rarity: 'Secret' },
    { id: 'mekainu', src: './img/mekainu.png', name: 'メカ犬', value: 15500, rarity: 'Secret' },
    { id: 'kobura', src: './img/kobura.png', name: 'コブラ', value: 16000, rarity: 'Secret' },
    { id: 'soccerlaion', src: './img/soccerlaion.JPG', name: 'ライオンサッカー(BallRot限定)', value: 16000, rarity: 'Secret-' },
    { id: 'kabaking', src: './img/kabaking.png', name: 'カバキング', value: 16500, rarity: 'Secret' },
    { id: 'tutakinoko', src: './img/tutakinoko.JPG', name: 'ツタきのこ(ForestRot限定)', value: 16500, rarity: 'Secret-' },
    { id: 'kaerutoire', src: './img/kaerutoire.png', name: 'カエルトイレ', value: 17000, rarity: 'Secret' },
    { id: 'wolfdensirenzi', src: './img/wolfdensirenzi.png', name: '電子レンジオオカミ', value: 17000, rarity: 'Secret' },
    { id: 'uchuhikoushi', src: './img/uchuhikoushi.png', name: '宇宙飛行士', value: 17500, rarity: 'Secret' },
    { id: 'lovepad', src: './img/lovepad.png', name: 'Loveパッド', value: 18000, rarity: 'Secret-' },
    { id: 'tranp', src: './img/tranp.png', name: 'トランプキング', value: 18000, rarity: 'Secret' },
    { id: 'mcpene', src: './img/mcpene.png', name: 'ムキムキ', value: 19000, rarity: 'Secret' },
    { id: 'tungballe', src: './img/tungballe.png', name: 'タンタンサフ＆バレリーナ', value: 19000, rarity: 'Secret' },
    { id: 'n_tombtombtombsahur', src: './img/noimage.svg', name: 'Tomb Tomb Tomb Sahur', value: 19000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'koma', src: './img/koma.png', name: 'コマ', value: 20000, rarity: 'Secret' },
    { id: 'niwatorisouryo', src: './img/niwatorisouryo.png', name: '座ってるにわとり', value: 21000, rarity: 'Secret' },
    { id: 'pitiata', src: './img/pitiata.png', name: '竜', value: 22000, rarity: 'Secret' },
    { id: 'basket', src: './img/basket.png', name: 'バスケット（イースターロット）', value: 22000, rarity: 'Secret-' },
    { id: 'los67', src: './img/los67.png', name: 'ロス67(合成限定)', value: 22500, rarity: 'Secret' },
    { id: 'kitunesouryo', src: './img/kitunesouryo.png', name: '狼', value: 23000, rarity: 'Secret' },
    { id: 'sameking', src: './img/sameking.png', name: 'サメキング', value: 23500, rarity: 'Secret' },
    { id: 'sakanaking', src: './img/sakanaking.png', name: '魚キング', value: 24000, rarity: 'Secret' },
    { id: 'supaiku', src: './img/supaiku.JPG', name: 'サッカースパイク(BallRot限定)', value: 24000, rarity: 'Secret-' },
    { id: 'ie', src: './img/ie.png', name: '家', value: 25000, rarity: 'Secret' },
    { id: 'chinpanking', src: './img/chinpanking.png', name: 'チンパンジニーキング', value: 25000, rarity: 'Secret' },
    { id: '25', src: './img/25.png', name: '25(クリスマス合成限定)', value: 25000, rarity: 'Secret-' },
    { id: 'taimatu', src: './img/taimatu.png', name: 'たいまつ持ってるやつ', value: 26000, rarity: 'Secret' },
    { id: 'penginkingini', src: './img/penginkingini.JPG', name: 'ペンギンキンギー二(合成合成限定)', value: 27000, rarity: 'Secret' },
    { id: 'itigoaisu', src: './img/itigoaisu.JPG', name: 'いちごアイス', value: 28000, rarity: 'Secret' },
    { id: 'n_witchywitch', src: './img/noimage.svg', name: 'Witchy Witch', value: 28000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'tiriabogado', src: './img/tiriabogado.png', name: 'チリ&アボガド', value: 29000, rarity: 'Secret' },
    { id: 'kamentako', src: './img/kamentako.png', name: '仮面たこ', value: 30000, rarity: 'Secret' },
    { id: 'piero', src: './img/piero.png', name: 'ピエロ', value: 31000, rarity: 'Secret' },
    { id: 'klombo', src: './img/klombo.png', name: 'クロムボ', value: 32000, rarity: 'Secret' },
    { id: 'tictac', src: './img/tictac.png', name: 'チクタク(合成限定)', value: 33000, rarity: 'Secret' },
    { id: 'yousei', src: './img/yousei.JPG', name: 'ようせい(ForestRot限定)', value: 34000, rarity: 'Secret-' },
    { id: 'tempelio', src: './img/tempelio.png', name: 'テンペリオ', value: 34000, rarity: 'Secret' },
    { id: 'itigozou', src: './img/itigozou.png', name: 'ストロベリーエレファント', value: 35000, rarity: 'Secret' },
    { id: 'shtekerito', src: './img/shtekerito.png', name: '電球', value: 35000, rarity: 'Secret' },
    { id: 'wanitrack', src: './img/wanitrack.JPG', name: 'ワニトラック（合成限定）', value: 36000, rarity: 'Secret' },
    { id: 'mekauma', src: './img/mekauma.png', name: 'メカ馬', value: 37000, rarity: 'Secret' },
    { id: 'goal', src: './img/goal.JPG', name: 'ゴール(BallRot限定)', value: 37500, rarity: 'Secret-' },
    { id: 'capanna', src: './img/capanna.png', name: 'カッパーナ', value: 38000, rarity: 'Secret' },
    { id: 'n_jackowhacko', src: './img/noimage.svg', name: 'Jacko Whacko', value: 39000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'spageti', src: './img/spageti.png', name: 'スパゲティトイレ', value: 40000, rarity: 'Secret' },
    { id: 'lostinpan', src: './img/lostinpan.JPG', name: 'ロスチンパンジー二(合成限定)', value: 41000, rarity: 'Secret' },
    { id: 'royals', src: './img/royals.png', name: 'チンパンジー夫婦', value: 42000, rarity: 'Secret-' },
    { id: 'kaizokukuruma', src: './img/kaizokukuruma.png', name: '海賊の車', value: 43000, rarity: 'Secret' },
    { id: 'hebihune', src: './img/hebihune.png', name: 'へび船', value: 44000, rarity: 'Secret' },
    { id: 'cabritos', src: './img/cabritos.png', name: 'ヤギ2人(合成限定)', value: 45000, rarity: 'Secret' },
    { id: 'corngozira', src: './img/corngozira.JPG', name: 'コーンゴジラ(合成限定)', value: 46000, rarity: 'Secret' },
    { id: 'arigatou', src: './img/arigato.png', name: 'ありがとう', value: 47000, rarity: 'Secret' },
    { id: 'n_scarabella', src: './img/noimage.svg', name: 'Scarabella', value: 48000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_lamonsterspookolah', src: './img/noimage.svg', name: 'La Monster Spookolah', value: 48000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_discoroller', src: './img/noimage.svg', name: 'Disco Roller', value: 49000, rarity: 'Secret' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'doragon', src: './img/doragon.png', name: 'ドラゴン', value: 50000, rarity: 'Secret' },
    { id: 'cake', src: './img/cake.png', name: 'ケーキ', value: 50000, rarity: 'Secret' },

    //　Eternal
    { id: 'n_jackodusa', src: './img/n_jackodusa.png', name: 'Jackodusa', value: 51000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'eggie', src: './img/eggie.png', name: 'エッグ家（イースターロット）', value: 52000, rarity: 'Eternal-' },
    { id: 'soccerstadium', src: './img/soccerstadium.JPG', name: 'スタジアム(BallRot限定)', value: 52000, rarity: 'Eternal-' },
    { id: 'kujaku', src: './img/kujaku.png', name: 'クジャク', value: 53000, rarity: 'Eternal' },
    { id: 'yule', src: './img/yule.png', name: 'ツリートナカイ(クリスマス合成限定)', value: 54000, rarity: 'Eternal-' },
    { id: 'tutasika', src: './img/tutasika.JPG', name: '鹿(ForestRot限定)', value: 55000, rarity: 'Eternal-' },
    { id: 'n_vulturinoskeletono', src: './img/n_vulturinoskeletono.png', name: 'Vulturino Skeletono', value: 55000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_jingledeer', src: './img/noimage.svg', name: 'Jingle Deer', value: 56000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'gorgon', src: './img/gorgon.png', name: 'ゴジラ(合成限定)', value: 57000, rarity: 'Eternal' },
    { id: 'n_necromano', src: './img/noimage.svg', name: 'Necromano', value: 59000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'lacrazy', src: './img/lacrazy.png', name: 'ラクレイジー', value: 60000, rarity: 'Eternal' },
    { id: 'n_dindonigongoni', src: './img/n_dindonigongoni.png', name: 'Din Doni Gongoni', value: 60000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_kitsunaura', src: './img/n_kitsunaura.png', name: 'Kitsunaura', value: 61000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_mundialocampiono', src: './img/noimage.svg', name: 'Mundialo Campiono', value: 62000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_pavoloco', src: './img/n_pavoloco.png', name: 'Pavoloco', value: 62000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_elcrunchador', src: './img/n_elcrunchador.png', name: 'El Crunchador', value: 63000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'croissa', src: './img/croissa.png', name: 'クロワッサン', value: 65000, rarity: 'Eternal' },
    { id: 'gigalitraktos', src: './img/gigalitraktos.png', name: 'Gigalitraktos Spidorobos', value: 66000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'humberger', src: './img/humberger.JPG', name: 'ハンバーガーポテト（合成限定）', value: 70000, rarity: 'Eternal' },
    { id: 'n_galaxioastro', src: './img/noimage.svg', name: 'Galaxio Astro', value: 71000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_gattinoemortosso', src: './img/noimage.svg', name: 'Gattino e Mortosso', value: 72000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_arcangelomantisio', src: './img/n_arcangelomantisio.png', name: 'Arcangelo Mantisio', value: 73000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_salsicinofuriosino', src: './img/n_salsicinofuriosino.png', name: 'Salsicino Furiosino', value: 75000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'tiramis', src: './img/tiramis.png', name: '潜水艦', value: 77000, rarity: 'Eternal' },
    { id: 'n_turbinosupremo', src: './img/noimage.svg', name: 'Turbino Supremo', value: 78000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'track', src: './img/track.png', name: 'トラック', value: 80000, rarity: 'Eternal' },
    { id: 'messi', src: './img/messi.JPG', name: 'メッシ(BallRot限定)', value: 81000, rarity: 'Eternal-' },
    { id: 'lonaudo', src: './img/lonaudo.JPG', name: 'クリロナ(BallRot限定)', value: 81000, rarity: 'Eternal-' },
    { id: 'n_celestotortello', src: './img/n_celestotortello.png', name: 'Celesto Tortello', value: 83000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'santani', src: './img/santani.png', name: 'サンタツリー(クリスマス合成限定)', value: 84000, rarity: 'Eternal-' },
    { id: 'pinkkuma', src: './img/pinkkuma.png', name: 'ピンククマ', value: 85000, rarity: 'Eternal' },
    { id: 'kanigacha', src: './img/kanigacha.png', name: 'かにガチャガチャ', value: 85000, rarity: 'Eternal' },
    { id: 'n_gargorion', src: './img/n_gargorion.png', name: 'Gargorion', value: 86000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'syoberuka', src: './img/syoberuka.png', name: 'ショベルカー', value: 87000, rarity: 'Eternal' },
    { id: 'bazrait', src: './img/bazrait.png', name: 'フィッシー二ロボ', value: 90000, rarity: 'Eternal' },
    { id: 'tralaledon', src: './img/tralaledon.JPG', name: 'トララレドン（合成限定）', value: 91000, rarity: 'Eternal' },
    { id: 'n_buzzbuzziniguardini', src: './img/n_buzzbuzziniguardini.png', name: 'Buzz Buzzini Guardini', value: 93000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'kanransya', src: './img/kanransya.png', name: '背中観覧車', value: 95000, rarity: 'Eternal' },
    { id: 'n_kangopuncho', src: './img/noimage.svg', name: 'Kango Puncho', value: 97000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'lostractoritos', src: './img/noimage.svg', name: 'Los Tractoritos', value: 98000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'taihou', src: './img/taihou.png', name: '大砲', value: 100000, rarity: 'Eternal' },
    { id: 'choconedragon', src: './img/choconedragon.png', name: 'ラブドラゴン', value: 101000, rarity: 'Eternal-' },
    { id: 'n_skullantula', src: './img/noimage.svg', name: 'Skullantula', value: 102000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'shipship', src: './img/shipship.png', name: 'シップシップサフー（合成限定）', value: 103000, rarity: 'Eternal' },
    { id: 'n_ladypegasina', src: './img/n_ladypegasina.png', name: 'Lady Pegasina', value: 105000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_webocrow', src: './img/noimage.svg', name: 'Web O Crow', value: 108000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_fuminogearzino', src: './img/n_fuminogearzino.png', name: 'Fumino Gearzino', value: 110000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'kirinbas', src: './img/kirinbas.png', name: 'キリンバス', value: 115000, rarity: 'Eternal' },
    { id: 'n_elgrimreapero', src: './img/noimage.svg', name: 'El Grim Reapero', value: 117000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'me', src: './img/me.png', name: '目いっぱい', value: 120000, rarity: 'Eternal' },
    { id: 'n_capitanomortarino', src: './img/noimage.svg', name: 'Capitano Mortarino', value: 123000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_wreckzilla', src: './img/n_wreckzilla.png', name: 'Wreckzilla', value: 125000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'duocavallo', src: './img/duocavallo.png', name: 'Duocavallo', value: 127000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'kusariuma', src: './img/kusariuma.png', name: 'クサリうま', value: 130000, rarity: 'Eternal' },
    { id: 'n_guroguro', src: './img/n_guroguro.png', name: 'Guro Guro', value: 135000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_gladiagattoerattino', src: './img/noimage.svg', name: 'Gladiagatto e Rattino', value: 137000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'lasuper', src: './img/lasuper.JPG', name: 'ラスペリオー（合成限定）', value: 140000, rarity: 'Eternal' },
    { id: 'n_harpanzee', src: './img/n_harpanzee.png', name: 'Harpanzee', value: 143000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_magicomoonman', src: './img/n_magicomoonman.png', name: 'Magico Moonman', value: 145000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_catrinamatadora', src: './img/n_catrinamatadora.png', name: 'Catrina Matadora', value: 147000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_vulkarion', src: './img/n_vulkarion.png', name: 'Vulkarion', value: 150000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_laskullcombinacion', src: './img/n_laskullcombinacion.png', name: 'La Skull Combinacion', value: 153000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_scorpidusaspiderusa', src: './img/n_scorpidusaspiderusa.png', name: 'Scorpidusa Spiderusa', value: 155000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_antonistrongoni', src: './img/n_antonistrongoni.png', name: 'Antoni Strongoni', value: 157000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_bullzilla', src: './img/n_bullzilla.png', name: 'Bullzilla', value: 160000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_frizzooka', src: './img/n_frizzooka.png', name: 'Frizzooka', value: 163000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_jetzilla', src: './img/noimage.svg', name: 'Jetzilla', value: 165000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_mechatraladone', src: './img/n_mechatraladone.png', name: 'Mecha Traladone', value: 170000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_carouselino', src: './img/n_carouselino.png', name: 'Carouselino', value: 175000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_jackosaurus', src: './img/n_jackosaurus.png', name: 'Jackosaurus', value: 177000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'losgigalitraktos', src: './img/losgigalitraktos.png', name: 'Los Gigalitraktos', value: 180000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_gorillatron', src: './img/n_gorillatron.png', name: 'Gorillatron', value: 183000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_iceberrymammoth', src: './img/n_iceberrymammoth.png', name: 'Iceberry Mammoth', value: 185000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_spectrella', src: './img/n_spectrella.png', name: 'Spectrella', value: 187000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_marionarch', src: './img/n_marionarch.png', name: 'Marionarch', value: 190000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_iljackoleros', src: './img/n_iljackoleros.png', name: 'Il Jackoleros', value: 195000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'taihou3', src: './img/taihou3.png', name: '大砲ケルベロス', value: 200000, rarity: 'Eternal' },

    /* 対応するキャラがシートで特定できなかったもの（非表示のまま）
    { id: 'umaibou', src: './img/umaibou.png', name: 'うまい棒ヒーロー', value: 48000, rarity: 'Secret' },
    { id: 'honedragon', src: './img/honedragon.png', name: '骨ドラゴン', value: 56000, rarity: 'Secret' },
    { id: 'butasensya', src: './img/butasensya.png', name: '豚戦車', value: 71000, rarity: 'Eternal' },
    { id: 'n_cookieemilky', src: './img/noimage.svg', name: 'Cookie e Milky', value: 74000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'kumo', src: './img/kumo.png', name: 'クモ', value: 75000, rarity: 'Eternal' },
    { id: 'n_gingerex', src: './img/noimage.svg', name: 'Gingerex', value: 92000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'loskumo', src: './img/loskumo.png', name: 'ロスクモ（合成限定）', value: 110000, rarity: 'Eternal' },
    { id: 'n_bearinipolariniguardini', src: './img/noimage.svg', name: 'Bearini Polarini Guardini', value: 116000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_frostygriffone', src: './img/noimage.svg', name: 'Frosty Griffone', value: 148000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_snowminimechinini', src: './img/noimage.svg', name: 'Snowmini Mechinini', value: 167000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_sleighbearo', src: './img/n_sleighbearo.png', name: 'Sleighbearo', value: 173000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'n_hohoskelebone', src: './img/noimage.svg', name: 'Ho Ho Skelebone', value: 182000, rarity: 'Eternal' }, // 2026/12 追加（画像・日本語名は仮）
    { id: 'toire', src: './img/SkibidiToilet.png', name: 'スケビティートイレ', value: 350000, rarity: 'Eternal' },
    */
];

// 画像がまだないモンスター（noimage.svg）は、モンスター名入りのプレースホルダー画像に差し替える。
// 画像を用意したら src を実際の画像に書き換えるだけで、ここは自動で対象外になる。
(function () {
    const PLACEHOLDER = './img/noimage.svg';

    function escapeXml(s) {
        return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
    }

    // 名前を行に分ける（英語は単語ごと、日本語は文字数で区切る）
    function wrapName(name, maxChars) {
        const words = String(name).trim().split(/\s+/);
        const lines = [];
        let cur = '';
        for (const w of words) {
            if (w.length > maxChars) {
                if (cur) { lines.push(cur); cur = ''; }
                for (let i = 0; i < w.length; i += maxChars) lines.push(w.slice(i, i + maxChars));
                continue;
            }
            if (!cur) cur = w;
            else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
            else { lines.push(cur); cur = w; }
        }
        if (cur) lines.push(cur);
        return lines;
    }

    function makeNameSvg(name) {
        const isAscii = /^[\x00-\x7F]*$/.test(name);
        const charWidth = isAscii ? 0.66 : 1.05; // 太字1文字の幅（フォントサイズ比）
        // 小さいカードでも読めるよう、文字がいちばん大きくなる折り返し方を選ぶ（英語の単語は途中で切らない）
        const longestWord = isAscii ? Math.max(...String(name).trim().split(/\s+/).map(w => w.length)) : 1;
        let best = null;
        for (let maxChars = Math.min(isAscii ? Math.max(5, longestWord) : 3, 16); maxChars <= (isAscii ? 16 : 10); maxChars++) {
            const lines = wrapName(name, maxChars);
            if (lines.length > 4) continue;
            const longest = Math.max(...lines.map(l => l.length));
            const size = Math.min(48, 184 / (longest * charWidth), 150 / (lines.length * 1.15));
            if (!best || size > best.size) best = { lines, size };
        }
        const lines = best.lines;
        const fontSize = Math.floor(best.size);
        const lineHeight = fontSize * 1.15;
        const top = 88 - ((lines.length - 1) * lineHeight) / 2;
        const textEls = lines.map((l, i) =>
            `<text x="100" y="${(top + i * lineHeight).toFixed(1)}" font-family="sans-serif" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="middle" fill="#374151">${escapeXml(l)}</text>`
        ).join('');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">`
            + `<rect width="200" height="200" rx="16" fill="#e5e7eb"/>`
            + textEls
            + `<text x="100" y="182" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#9ca3af">画像準備中</text>`
            + `</svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    for (const m of images) {
        if (m.src === PLACEHOLDER) m.src = makeNameSvg(m.name);
    }
})();
