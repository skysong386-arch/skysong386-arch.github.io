# Jino PRG Center 홈페이지 이미지 세트

GitHub Pages 등 홈페이지에서 화면 위치와 배경색에 맞춰 바로 고를 수 있도록 만든 이미지 세트입니다. 파일명에서 `dark`는 어두운 배경용, `light`는 밝은 배경용입니다. 헤더와 푸터의 SVG는 투명 배경이며 글자는 경로로 변환했습니다.

| 위치 | 폴더 | 권장 사용 |
| --- | --- | --- |
| 상단 메뉴 | `01-Header` | `jino-header-*.svg`는 심볼+브랜드명, `jino-compact-*.svg`는 좁은 모바일 화면용 심볼 |
| 첫 화면 | `02-Hero` | 데스크톱 1760×660, 모바일 900×1280. 각 크기에 밝은 배경과 어두운 배경, PNG와 WebP 제공 |
| 프로그램 목록 | `03-Program-Cards` | 01–05별 800×480 이미지의 밝은 배경과 어두운 배경, 64·256px 아이콘. 02–05는 기능과 이름을 가정한 시안 |
| 하단 푸터 | `04-Footer` | 밝은 바탕용 로고 또는 어두운 바탕용 흰색 단색 로고 |
| GitHub·SNS·소개 | `05-Sharing-and-Profile` | 센터 공유 1200×630, 쇼츠 GitHub 1280×640, 프로필 아이콘 400×400, 목사님 소개 1600×900 |
| 브라우저 탭과 저장 아이콘 | `06-Browser-Icons` | SVG·ICO 파비콘, 32px PNG, 180px Apple Touch 아이콘, 192·512px PNG |
| 배치 예시 | `07-Preview` | 화면별로 넣을 파일을 비교한 이미지 |

## GitHub Pages에 적용

ZIP을 풀고 원하는 폴더를 저장소의 `assets/jino/` 아래에 복사합니다. 다음 예제는 홈페이지 HTML 파일이 저장소의 최상위 디렉터리에 있을 때의 상대 경로입니다.

```html
<head>
  <link rel="icon" href="./assets/jino/06-Browser-Icons/favicon.ico" sizes="any">
  <link rel="icon" href="./assets/jino/06-Browser-Icons/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="./assets/jino/06-Browser-Icons/apple-touch-icon.png">
</head>
```

자동 다크 모드를 적용하는 페이지라면 다음과 같이 화면 폭에 따라 다른 배너를 사용할 수 있습니다. 700px은 예시이며 홈페이지 레이아웃에 맞춰 조정할 수 있습니다.

```html
<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)"
          srcset="./assets/jino/02-Hero/jino-hero-mobile-dark-900x1280.webp">
  <source media="(max-width: 700px)"
          srcset="./assets/jino/02-Hero/jino-hero-mobile-light-900x1280.webp">
  <source media="(prefers-color-scheme: dark)"
          srcset="./assets/jino/02-Hero/jino-hero-desktop-dark-1760x660.webp">
  <img src="./assets/jino/02-Hero/jino-hero-desktop-light-1760x660.webp"
       style="display:block;width:100%;height:auto"
       alt="Jino PRG Center. 목회 현장을 위한 탁월한 프로그램들. 첫 프로그램 Jino 쇼츠 제작스튜디오">
</picture>
```

링크 공유용 `og:image`에는 배포 후의 공개 이미지 전체 URL을 사용합니다. GitHub README에는 `jino-shorts-github-1280x640.png`의 저장소 내 상대 경로를 연결하면 됩니다.
