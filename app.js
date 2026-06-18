// MapleStory Challengers Server Guide Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tab Navigation System
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            
            // Remove active states
            navItems.forEach(nav => nav.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active states
            item.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // 2. Package Purchase Calculator
    const packageChecks = document.querySelectorAll('.pkg-check');
    const packageTotal = document.getElementById('package-total');

    function calculatePackages() {
        let total = 0;
        packageChecks.forEach(check => {
            if (check.checked) {
                total += parseInt(check.getAttribute('data-price'));
            }
        });
        packageTotal.textContent = total.toLocaleString() + '원';
        saveState();
    }

    packageChecks.forEach(check => {
        check.addEventListener('change', calculatePackages);
    });

    // 3. Level Slider & Hunting Zone Logic
    const lvlRange = document.getElementById('lvl-range');
    const lvlVal = document.getElementById('lvl-val');
    const huntLevelRange = document.getElementById('hunt-level-range');
    const huntZoneName = document.getElementById('hunt-zone-name');
    const huntBoosterCount = document.getElementById('hunt-booster-count');
    const huntInstructions = document.getElementById('hunt-instructions');

    const huntingData = [
        {
            min: 0, max: 29,
            rangeText: "0 ~ 30 Lvl",
            zone: "챌린저스 캐릭터 생성 및 튜토리얼",
            booster: "사용 안함",
            instructions: "챌린저스 생성 보상을 받고, 하이퍼버닝 기본 보상을 인벤토리에 챙겨두세요."
        },
        {
            min: 30, max: 100,
            rangeText: "30 ~ 100 Lvl",
            zone: "슈피겔만의 모자속 세상",
            booster: "사용 안함",
            instructions: "테마던전을 돌거나 모자속 세상에서 폭풍 레벨업을 진행합니다."
        },
        {
            min: 101, max: 199,
            rangeText: "101 ~ 199 Lvl",
            zone: "슈피겔만의 모자속 세상",
            booster: "사용 안함",
            instructions: "101레벨 달성 즉시 '울티마 이벤트'를 수령하여 1일차 출석 보상인 '정령의 펜던트(정펜)'를 장착하고 사냥을 지속하세요."
        },
        {
            min: 200, max: 219,
            rangeText: "200 ~ 220 Lvl",
            zone: "숨겨진 호수가",
            booster: "VIP 부스터 1개 사용",
            instructions: "200레벨 신입 용병 지원 미션에서 VIP 부스터 10개를 즉시 수령합니다. 부스터 1개를 사용하고 하이퍼 버닝 레벨 달성 보상과 아케인 심볼을 착용하세요."
        },
        {
            min: 220, max: 224,
            rangeText: "220 ~ 225 Lvl",
            zone: "춤추는 구두 점령지",
            booster: "VIP 부스터 1개 사용",
            instructions: "부스터 1개를 쓰고 남은 꿀 레벨업 구간입니다. 하이퍼버닝 심볼과 혜택을 계속 적용해 줍니다."
        },
        {
            min: 225, max: 229,
            rangeText: "225 ~ 230 Lvl",
            zone: "춤추는 구두 점령지 or 닭이 뛰노는 곳",
            booster: "사냥 및 퀘스트",
            instructions: "길라잡이 퀘스트를 깨며 아케인 심볼 보충 및 230 사냥터 진입을 준비합니다."
        },
        {
            min: 230, max: 239,
            rangeText: "230 ~ 240 Lvl",
            zone: "그림자가 춤추는 곳 2 or 폐쇄구역 2",
            booster: "VIP 부스터 1개 사용",
            instructions: "부스터 1개를 소진하고 남은 경험치는 순수 사냥으로 밀어붙입니다. 경험치 버프약(보약 빌드) 도핑을 적극 권장합니다."
        },
        {
            min: 240, max: 254,
            rangeText: "240 ~ 255 Lvl",
            zone: "별이 삼켜진 심해 3 or 6",
            booster: "VIP 부스터 5개 사용",
            instructions: "부스터 5개를 연속하여 대량의 에너지를 채워 레벨링을 속진하고, 남은 필요 수치는 직접 사냥으로 메꿔줍니다."
        },
        {
            min: 255, max: 259,
            rangeText: "255 ~ 260 Lvl",
            zone: "고통의 미궁 중심부 6",
            booster: "VIP 부스터 2개 사용",
            instructions: "남은 VIP 부스터 2개를 모두 쏟아 붓습니다. 260 전직 전 <strong>'버닝 비욘드' 지정 여부</strong>를 무조건 체크하여 활성화해야 합니다!!"
        },
        {
            min: 260, max: 285,
            rangeText: "260 Lvl 이후",
            zone: "직업별 추천 세르니움 이상 사냥터",
            booster: "사용 완료 (남은 비약/사냥)",
            instructions: "각 직업군에 최적화된 최신 유튜브 사냥 영상을 참고하여 도핑 사냥을 이어갑니다. 6차 전직 및 에픽던전을 진행하세요."
        }
    ];

    function updateHuntingGuide() {
        const val = parseInt(lvlRange.value);
        lvlVal.textContent = val;

        const info = huntingData.find(d => val >= d.min && val <= d.max) || huntingData[huntingData.length - 1];
        
        huntLevelRange.textContent = info.rangeText;
        huntZoneName.textContent = info.zone;
        huntBoosterCount.textContent = info.booster;
        huntInstructions.innerHTML = info.instructions;
        
        saveState();
    }

    lvlRange.addEventListener('input', updateHuntingGuide);


    // 4. Boss Coin Shop Simulation Calculator
    const coinItems = {
        'white-cube': { count: 0, price: 25, max: 200, valEl: document.getElementById('white-cube-val') },
        'black-cube': { count: 0, price: 15, max: 400, valEl: document.getElementById('black-cube-val') }
    };
    const bossCoinNeeded = document.getElementById('boss-coin-needed');

    function updateCoinShop() {
        let totalCoins = 0;
        for (const key in coinItems) {
            const item = coinItems[key];
            item.valEl.textContent = item.count;
            totalCoins += item.count * item.price;
        }
        bossCoinNeeded.textContent = totalCoins.toLocaleString();
        saveState();
    }

    document.querySelectorAll('.cnt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            const item = coinItems[target];
            const isPlus = btn.classList.contains('btn-plus');

            if (isPlus) {
                if (item.count < item.max) item.count++;
            } else {
                if (item.count > 0) item.count--;
            }
            updateCoinShop();
        });
    });


    // 5. Master / Challenger Mission Calculator
    const missionLevel = document.getElementById('mission-level');
    const bossChecks = document.querySelectorAll('.boss-check');
    const tierBadge = document.getElementById('tier-result-badge');
    const tierDesc = document.getElementById('tier-result-desc');
    const currentGoalTier = document.getElementById('current-goal-tier');

    function calculateTier() {
        const lv = parseInt(missionLevel.value);
        
        const cGemUnder = document.getElementById('boss-gem-under').checked; // 검밑솔
        const cBlackSolo = document.getElementById('boss-black-solo').checked; // 검마 솔플
        const cNormalSeren = document.getElementById('boss-normal-seren').checked; // 노말 세렌
        const cEasyKalos = document.getElementById('boss-easy-kalos').checked; // 이지 칼로스
        const cNormalMayril = document.getElementById('boss-normal-mayril').checked; // 노말 메이린
        const cEasyAdversary = document.getElementById('boss-easy-adversary').checked; // 이지 대적자
        const cHardMayril = document.getElementById('boss-hard-mayril').checked; // 하드 메이린

        let isMaster = false;
        let isChallenger = false;
        let reasons = [];

        // Check MASTER
        // 1. 285Lvl + 검밑솔 + 노말세렌 + 이지칼로스 + 노말메이린
        const masterCond285 = (lv >= 285 && cGemUnder && cNormalSeren && cEasyKalos && cNormalMayril);
        // 2. 284Lvl + 검밑솔 + 검마솔플 + 노말세렌 + 이지칼로스 + 노말메이린
        const masterCond284 = (lv >= 284 && cGemUnder && cBlackSolo && cNormalSeren && cEasyKalos && cNormalMayril);

        if (masterCond285 || masterCond284) {
            isMaster = true;
        }

        // Check CHALLENGER
        // 284Lvl + 검밑솔 + 검마솔플 + 노말세렌 + 이지칼로스 + 이지대적자 + 하드메이린
        const challengerCond284 = (lv >= 284 && cGemUnder && cBlackSolo && cNormalSeren && cEasyKalos && cEasyAdversary && cHardMayril);

        if (challengerCond284) {
            isChallenger = true;
        }

        // Render Results
        tierBadge.className = 'badge-tier'; // reset
        if (isMaster) {
            tierBadge.classList.add('tier-master');
            tierBadge.textContent = 'Master';
            tierDesc.innerHTML = '<strong>축하합니다! 마스터 등급 클리어 요건을 달성했습니다.</strong>';
            currentGoalTier.textContent = '마스터 (Master)';
            currentGoalTier.style.color = '#eab308';
        } else if (isChallenger) {
            tierBadge.classList.add('tier-challenger');
            tierBadge.textContent = 'Challenger';
            tierDesc.innerHTML = '<strong>축하합니다! 챌린저 등급 클리어 요건을 달성했습니다.</strong>';
            currentGoalTier.textContent = '챌린저 (Challenger)';
            currentGoalTier.style.color = '#3b82f6';
        } else {
            tierBadge.classList.add('tier-none');
            tierBadge.textContent = '없음';
            currentGoalTier.textContent = '미달성';
            currentGoalTier.style.color = '#64748b';

            // Detail feedback
            let feedback = "목표 달성 실패: ";
            if (lv < 284) {
                feedback += "최소 284 레벨 달성이 요구됩니다. ";
            } else if (lv === 284) {
                if (!cBlackSolo) feedback += "[검은 마법사 솔플] 격파가 필수적입니다. ";
                if (!cNormalMayril && !cHardMayril) feedback += "[노말/하드 메이린] 격파가 필요합니다. ";
            }
            tierDesc.textContent = feedback || "미션 격파 수량이 부족합니다. 위 세부 요건을 다시 확인하세요.";
        }
        saveState();
    }

    missionLevel.addEventListener('change', calculateTier);
    bossChecks.forEach(check => check.addEventListener('change', calculateTier));


    // 6. Gear Checklist Progress Tracker
    const gearCheckboxes = document.querySelectorAll('.gear-checkbox');
    const gearProgressPct = document.getElementById('gear-progress-pct');

    function calculateGearProgress() {
        let completed = 0;
        const total = gearCheckboxes.length;

        gearCheckboxes.forEach(box => {
            const parent = box.closest('.gear-check-item');
            if (box.checked) {
                parent.classList.add('completed');
                completed++;
            } else {
                parent.classList.remove('completed');
            }
        });

        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
        gearProgressPct.textContent = pct + '%';
        saveState();
    }

    gearCheckboxes.forEach(box => {
        box.addEventListener('change', calculateGearProgress);
    });


    // 7. State management (Local Storage)
    function saveState() {
        const state = {
            packages: Array.from(packageChecks).map(c => c.checked),
            level: lvlRange.value,
            whiteCubes: coinItems['white-cube'].count,
            blackCubes: coinItems['black-cube'].count,
            missionLevel: missionLevel.value,
            bosses: Array.from(bossChecks).map(c => c.checked),
            gears: Array.from(gearCheckboxes).map(c => c.checked),
            burningBeyond: document.getElementById('check-burning-beyond').checked
        };
        localStorage.setItem('maple_challenger_guide_state', JSON.stringify(state));
    }

    function loadState() {
        const raw = localStorage.getItem('maple_challenger_guide_state');
        if (!raw) {
            // Initial calculations
            calculatePackages();
            updateHuntingGuide();
            updateCoinShop();
            calculateTier();
            calculateGearProgress();
            return;
        }

        try {
            const state = JSON.parse(raw);
            
            // Load packages
            if (state.packages && state.packages.length === packageChecks.length) {
                packageChecks.forEach((c, idx) => c.checked = state.packages[idx]);
            }
            
            // Load level
            if (state.level !== undefined) {
                lvlRange.value = state.level;
            }

            // Load cubes count
            if (state.whiteCubes !== undefined) coinItems['white-cube'].count = state.whiteCubes;
            if (state.blackCubes !== undefined) coinItems['black-cube'].count = state.blackCubes;

            // Load mission
            if (state.missionLevel !== undefined) missionLevel.value = state.missionLevel;
            if (state.bosses && state.bosses.length === bossChecks.length) {
                bossChecks.forEach((c, idx) => c.checked = state.bosses[idx]);
            }

            // Load gears
            if (state.gears && state.gears.length === gearCheckboxes.length) {
                gearCheckboxes.forEach((c, idx) => c.checked = state.gears[idx]);
            }

            // Load burning beyond
            if (state.burningBeyond !== undefined) {
                document.getElementById('check-burning-beyond').checked = state.burningBeyond;
            }

            // Trigger updates
            calculatePackages();
            updateHuntingGuide();
            updateCoinShop();
            calculateTier();
            calculateGearProgress();

        } catch (e) {
            console.error("Failed to load saved state", e);
        }
    }

    // Initialize on page load
    loadState();
});
