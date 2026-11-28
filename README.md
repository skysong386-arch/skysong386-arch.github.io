# Jino PRG Center

Jino 시리즈 프로그램 홈페이지(GitHub Pages). 주소: https://skysong386-arch.github.io/

## 구성
- `index.html` — 센터 첫 화면(시리즈 소개·프로그램 카드·약속)
- `shorts/` — Jino 쇼츠 제작스튜디오 소개, `changelog.html` 버전 기록, `version.json`(앱 '업데이트 확인'이 읽는 파일)
- `assets/` — 공통 스타일·스크립트·로고(목사님 로고 세트: 네이비 #101A2C · 민트 #58F0B8)
- `tools/build.mjs` — 새 버전이 나오면 실행

## 새 버전이 나왔을 때
```
node tools/build.mjs "<앱 저장소>\CHANGELOG.md" <빌드 번호>
```
버전 기록 페이지와 version.json이 함께 바뀝니다. 그다음 커밋·푸시하면 몇 분 뒤 홈페이지에 반영됩니다.

## 다운로드 단추
지금은 '곧 공개'. 안정판이 나오면 GitHub 릴리스에 설치 파일을 올리고 `shorts/index.html`의 `btn soon` 두 곳을 다운로드 링크로 바꿉니다.

© 2026 Kim Jin oh · Jino Shorts Studio. 'Jino' 이름과 로고는 상표로, 사이트 코드와 별개입니다.
