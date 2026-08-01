# 마음기록 · 자기성찰 기록 앱 (Expo / React Native)

매시간 알림을 받아 **현재 활동·감정·한 줄 메모**를 5초 안에 기록하고, 기록이 쌓이면 **포인트와 아바타 꾸미기 아이템**을 모으는 따뜻하고 귀여운 2D 게임풍 앱입니다. 모든 데이터는 **기기에만 오프라인 저장**됩니다.

## 실행 방법 (안드로이드 폰 · Expo Go)

1. 폰에 **Expo Go** 앱 설치 (Google Play).
2. 이 폴더에서 개발 서버 실행:
   ```bash
   npx expo start
   ```
3. 터미널의 **QR 코드**를 Expo Go(안드로이드)로 스캔하면 폰에서 앱이 열립니다. (폰과 Mac이 같은 Wi‑Fi. 안 되면 `npx expo start --tunnel`)

> 이 Mac은 npm 캐시 권한 문제가 있어 **패키지 설치 시**에는 `export npm_config_cache=<쓰기가능경로>` 를 앞에 붙여야 합니다. `expo start` 는 캐시에 쓰지 않으므로 그대로 실행하면 됩니다.

## 주요 화면

- **홈** — 아바타, 보유 포인트, 오늘의 기록 현황(진행 링), 연속 기록, "지금 기록하기".
- **기록**(모달) — 활동 → 감정 → 한 줄 메모, 저장 시 포인트 획득 연출.
- **리포트** — 일간/주간 전환, 감정 변화 그래프, 활동 분포.
- **보관함** — 포인트로 아이템 구매/수집.
- **꾸미기** — 아바타에 아이템 착용(실시간 미리보기).
- **설정** — 알림 on/off, 활동 시간대, 테스트 알림, 데이터 초기화.

## 알림에 대해

- 활동 시간대(기본 9~22시) 안에서 매 정시에 로컬 알림이 울립니다.
- 로컬 알림은 Expo Go에서 동작합니다. 백그라운드 정시성이 기기 절전에 영향받으면, 독립 실행형이 필요할 때 EAS로 **개발 빌드/APK**를 만들 수 있습니다.

## 구조

```
src/
  app/                # 화면 (expo-router)
    _layout.tsx       # 폰트/하이드레이션/온보딩 가드/알림 딥링크
    (tabs)/           # 홈·리포트·보관함·꾸미기
    record.tsx settings.tsx onboarding.tsx
  components/          # Avatar, ProgressRing, EmotionChart, 픽커 등
  data/               # emotions / activities / items 카탈로그
  store/useStore.ts   # zustand + AsyncStorage 영속화
  lib/                # notifications / points / date
  theme/              # 색·타이포·간격
```
