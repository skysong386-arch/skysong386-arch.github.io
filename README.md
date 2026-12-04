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

## 다운로드 단추 (승인제 · 구글 드라이브)
홈페이지는 누구나 볼 수 있고, **설치 파일은 이 저장소에 올리지 않습니다.**
공개 저장소에 올린 파일(릴리스 포함)은 누구나 받을 수 있고, 지워도 Git 기록에 남기 때문입니다.

설치 파일은 구글 드라이브에 두고, 요청한 사람을 승인해 받게 합니다.

1. 구글 드라이브에 프로그램 폴더를 만들고 설치 파일을 올립니다.
2. 파일 → 공유 → **일반 액세스: '제한됨'** (‘링크가 있는 모든 사용자’로 바꾸지 마세요).
3. '링크 복사'로 주소를 복사합니다.
4. `assets/downloads.js` 맨 위 `JINO_DOWNLOADS`에서 해당 프로그램의 `url: ""` 사이에 붙이고, `version`·`size`를 맞춥니다.
5. 커밋·푸시하면 그 프로그램의 모든 단추가 '곧 공개' → '다운로드 요청'으로 바뀝니다.

- 요청이 오면 메일(또는 드라이브 파일의 '공유' 단추에 뜨는 요청 알림)에서 **뷰어**로 승인합니다.
- 새 버전은 드라이브에서 파일 → **'버전 관리'**로 같은 파일에 덮어 올리면 주소와 승인 명단이 그대로 유지됩니다(`url`을 바꿀 필요 없음).
- 폴더를 공유하면 승인 한 번으로 그 폴더의 파일 전체를 받을 수 있습니다. 프로그램별로 따로 승인하려면 파일 단위(또는 프로그램별 폴더)로 공유하세요.
- 안내 페이지: `download.html`(받는 방법). 주소는 drive.google.com만 받아들입니다.

© 2026 Kim Jin oh · Jino Shorts Studio. 'Jino' 이름과 로고는 상표로, 사이트 코드와 별개입니다.


## 제품 06 · Jino Media Studio
- 페이지: `media-studio/` · 앱 아이콘: `assets/jino-programs/02-App-Icons/06-media-studio/` (SVG·PNG 16~1024·ICO)
- 카드 `assets/jino-programs/cards/06-media-studio-dark-960x540.*`, 공유 이미지 `assets/jino-programs/share/06-media-studio-1200x630.png`
- 다운로드 링크는 `assets/downloads.js`의 `"media-studio"` 항목에 넣습니다. 비어 있으면 '곧 공개'로 보입니다.
- 기준: Jino Brand·Product Standard 1.0.0(2026.12.04) §6. 설치 파일(EXE)과 Windows 실기·번역 품질 검증 전이므로 '시험판 검증 중'으로 표기합니다.

## 캐릭터 이미지
- 공개 폴더 `assets/jino/07-Character/`에는 **웹용 파생본(640·320px WebP)만** 둡니다. 2508px 원본은 이 저장소에 올리지 않습니다.
- 첫 화면: `jino-character-hero-900/480.webp`(손 펼친 컷아웃, 투명 배경) · 쇼츠 화면 속 인물: `jino-character-shorts-bust-480.webp`
- 용도(표준 §5): Round → 만든 사람 소개, App Guide → 받는 방법·도움말, 손 펼친 컷아웃 → 제품 안내, Profile Avatar·Rounded Square → 프로필·지원 화면.
- 공개 저장소에 한 번 올린 이미지는 지워도 Git 기록에 남습니다.
