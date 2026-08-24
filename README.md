# 크리스탈 버드 (Crystal Bird) 🇰🇷

> GPGPU 입자 → 플로우필드 애니메이션 → 언리얼 블룸 → 색수차 → 필름 그레인 → 모션 블러
>
> 결정체 형상의 새가 GPGPU로 구동되는 플로우필드 입자 애니메이션과 실시간 후처리 효과와 함께 살아 움직이는 인터랙티브 3D 경험.

<p align="center">
  <img width="100%" height="100%" src="./preview.png" alt="크리스탈 버드 미리보기" />
</p>

<div align="center">

**[🌐 라이브 데모](https://sigco3111.github.io/Crystal-Bird/)** · [원본 저장소 (영문)](https://github.com/SahilK-027/Crystal-Bird) · [원본 데모](https://crystal-bird.vercel.app/)

</div>

---

## 📖 프로젝트 소개

**크리스탈 버드**는 결정체처럼 빛나는 새 형상이 실시간 GPGPU 컴퓨팅, 플로우필드 입자 애니메이션, 그리고 다단계 후처리 효과로 둘러싸인 인터랙티브 3D 시각화 작품입니다. 마우스 드래그, 스크롤, 그리고 스페이스 키를 누른 채로 유지하면 슬로우 모션까지 — 다양한 상호작용으로 결정체 새와 그 주변을 흐르는 수만 개의 입자를 탐험할 수 있습니다.

이 저장소는 [SahilK-027/Crystal-Bird](https://github.com/SahilK-027/Crystal-Bird)의 **한글화(fork)** 버전입니다. 모든 UI 텍스트(페이지 제목, 로딩 화면, 온보딩 가이드, 회전식 힌트, 디버그 패널)가 자연스러운 한국어로 번역되어 있습니다.

---

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| 🪶 **결정체 새 형상** | Sketchfab Bee Eater 모델을 결정체 셰이더로 변환 — 마우스 호버 시 빛남 |
| 🌊 **GPGPU 플로우필드** | GPU에서 직접 연산되는 수만 개 입자가 새 주변을 유체처럼 흐릅니다 |
| ✨ **반짝임 입자** | 결정체 표면에서 끊임없이 생성되는 작은 반짝임 효과 |
| 🌌 **구름 배경** | 절차적 노이즈 기반 구름이 카메라를 따라 천천히 회전 |
| 🌳 **결정체 나뭇가지 & 수정** | 장면 하단의 결정체로 덮인 곡선형 가지와 매달린 수정 클러스터 |
| 💫 **후처리 파이프라인** | 블룸(언리얼) → 글로우 → 색수차 → 비네트 → 필름 그레인 → 모션 블러 |
| ⏱️ **슬로우 모션** | 스페이스 키를 누르고 있으면 부드러운 슬로우 모션 + 강한 색수차 |
| 🎵 **BGM** | Metriko의 앰비언트 트랙과 함께 즐기는 몰입형 모드 |
| 🛠️ **디버그 패널** | `?mode=debug` URL 파라미터로 Tweakpane 컨트롤 패널 활성화 |

---

## 🚀 빠른 시작

### 1. 저장소 클론

```bash
git clone https://github.com/sigco3111/Crystal-Bird.git
cd Crystal-Bird
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 자동 오픈.

### 4. 프로덕션 빌드

```bash
npm run build
```

`dist/` 폴더에 최적화된 산출물 생성 (HTML 45.4KB + JS 1.14MB).

### 5. 프로덕션 미리보기

```bash
npm run preview
```

---

## 🎮 사용법

| 조작 | 동작 |
|---|---|
| 🖱️ **드래그** | 장면을 궤도 회전 |
| 🖱️ **스크롤** | 확대 및 축소 |
| ✋ **마우스 호버** | 새에 마법 효과 ✨ (글로우 + 반짝임 강화) |
| ⌨️ **스페이스 (꾹 누름)** | 슬로우 모션 + 색수차 효과 |
| ❓ **`?mode=debug` URL 추가** | 디버그 컨트롤 패널 열기 |

> 첫 실행 시 자동으로 4단계 온보딩 팁이 표시됩니다. "다시 보지 않기" 체크 + 확인으로 닫을 수 있습니다.

---

## 🛠️ 기술 스택

### 핵심 라이브러리

| 라이브러리 | 버전 | 역할 |
|---|---|---|
| **[Three.js](https://threejs.org/)** | v0.182.0 | WebGL 3D 렌더링, GLTFLoader, OrbitControls |
| **[GLSL](https://www.khronos.org/opengl/wiki/OpenGL_Shading_Language)** | - | 커스텀 버텍스/프래그먼트 셰이더 22개 |
| **[Vite](https://vitejs.dev/)** | v6.0.0 | 빌드 도구 및 개발 서버 |
| **[GSAP](https://gsap.com/)** | v3.14.2 | 고성능 애니메이션 |
| **[Tweakpane](https://tweakpane.com/)** | v4.0.5 | 디버그 GUI 컨트롤 |
| **[three-perf](https://github.com/three-perf/three-perf)** | v1.0.11 | 실시간 성능 모니터링 |
| **[vite-plugin-glsl](https://github.com/UstymUkhman/vite-plugin-glsl)** | v1.5.1 | `.glsl` 파일 ES 모듈 임포트 |

### 후처리 파이프라인 (8단계)

```
렌더 → 글로우 패스 → 블룸 패스 → 색수차 → 비네트 → 필름 그레인 → 커스텀 패스 → 모션 블러 → 최종 합성
```

---

## 📂 프로젝트 구조

```
Crystal-Bird/
├── index.html                  # 메인 HTML (UI + 온보딩 + 힌트)
├── package.json                # 의존성 정의
├── vite.config.js              # Vite + GLSL 플러그인 설정
├── preview.png                 # README 미리보기 이미지
├── public/                     # 정적 자산
│   ├── audio/bgm.mp3           # 배경음악 (Metriko)
│   ├── draco/                  # GLTF 압축 해제기
│   ├── models/bird.glb         # 3D 새 모델 (Bee Eater)
│   ├── textures/cloud.png      # 구름 텍스처
│   └── favicon.png             # 파비콘
└── src/
    ├── main.js                 # 엔트리 포인트
    ├── Application.js          # 메인 앱 클래스 (오케스트레이터)
    ├── debug/
    │   └── PerformanceMonitor.js   # FPS/CPU/GPU 모니터
    ├── effects/
    │   └── SlowmoEffect.js     # 슬로우 모션 + 카메라 셰이크
    ├── environment/
    │   ├── CloudBackground.js  # 절차적 구름 배경
    │   └── CrystallineBranches.js # 결정체 나뭇가지 + 수정
    ├── gui/
    │   └── GUIManager.js       # Tweakpane 디버그 컨트롤
    ├── loaders/
    │   ├── LoadingScreen.js    # 로딩 진행률 UI
    │   └── ModelLoader.js      # GLTF → 결정체 새 + 플로우필드 시스템
    ├── managers/
    │   ├── AudioManager.js     # BGM 재생/일시정지
    │   ├── LoadingManager.js   # THREE.LoadingManager 래퍼
    │   ├── MouseManager.js     # 마우스 위치/속도/호버 추적
    │   ├── PostProcessingManager.js  # EffectComposer + 6개 패스
    │   ├── SceneManager.js     # 씬/카메라/렌더러/리사이즈
    │   └── ShaderMaterialManager.js  # 결정체 새 셰이더 머티리얼
    ├── particles/
    │   ├── FlowfieldParticleSystem.js # GPGPU 플로우필드 입자
    │   ├── SparkleParticleSystem.js    # 표면 반짝임 입자
    │   └── simulationShader.js         # GPGPU 시뮬레이션 셰이더
    └── shaders/                # 22개 GLSL 셰이더
        ├── bird/               # 결정체 새 셰이더 (vertex/fragment/noise/rotation)
        ├── cloudBackground/    # 구름 배경 셰이더
        ├── crystals/           # 수정 셰이더
        ├── particles/          # 플로우필드 + 반짝임 + 시뮬레이션
        └── postProcessing/     # 글로우/블룸/색수차/비네트/필름그레인/커스텀
```

---

## 🧠 핵심 구현

### 1. GPGPU 플로우필드 입자 시스템

3D 텍스처(`positionTexture`, `velocityTexture`)에 정점/속도 데이터를 저장하고, **컴퓨트 셰이더로 매 프레임 시뮬레이션**합니다. 입자 위치는 결정체 새의 외곽 정점에서 추출한 시드(`extractOuterVertices`)에서 시작해 curl noise + 플로우필드 벡터로 업데이트됩니다.

### 2. 결정체 새 셰이더

- **vertex.glsl**: 노이즈 기반 모자이크 변형, 회전 매트릭스
- **fragment.glsl**: 결정체 표면 — 프레넬 반사, 시선 방향 글로우, 호버 강화
- **rotation.glsl**: 카메라 매트릭스 기반 부드러운 회전
- **noise.glsl**: 공유 simplex 노이즈 함수

### 3. 후처리 파이프라인

`PostProcessingManager`는 6개의 `ShaderPass`를 체이닝합니다:

| 패스 | 셰이더 | 역할 |
|---|---|---|
| **Glow** | `glowPass.glsl` | 부드러운 외곽 글로우 |
| **Bloom** | UnrealBloomPass | 임계값 기반 발광 |
| **Chromatic Aberration** | `chromaticAberration.glsl` | RGB 채널 분리 |
| **Vignette** | `vignette.glsl` | 외곽 어둠 처리 |
| **Film Grain** | `filmGrain.glsl` | 노이즈 텍스처 |
| **Custom Pass** | `customPass.glsl` | 모션 블러 누적 |

### 4. 슬로우 모션

`SlowmoEffect`는 `requestAnimationFrame`의 deltaTime에 시간 배율(0.2)을 곱해 시각적으로 시간을 늦추고, 동시에 색수차 강도를 동적으로 높여 **초현실적 감각**을 만듭니다.

---

## 🌐 한글화 (i18n) 노트

이 저장소는 원본의 모든 UI 텍스트를 한국어로 번역했습니다. 변경된 파일은 다음과 같습니다:

| 파일 | 변경 내용 |
|---|---|
| `index.html` | 페이지 제목, 로딩 힌트, 시작 버튼 2개, 온보딩 모달(타이틀 + 부제 + 4개 팁), 회전식 힌트 4종, 푸터(다시 보지 않기 + 확인), nav 링크 (소스) |
| `src/loaders/LoadingScreen.js` | `'Ready to explore'` → `'탐험 준비 완료'` |
| `src/managers/AudioManager.js` | `aria-label 'Toggle music'` → `'음악 켜기/끄기'` |
| `src/gui/GUIManager.js` | Tweakpane 14개 folder title + 9개 property label 한글화 (식별자 키는 유지) |
| `vite.config.js` | `base: '/Crystal-Bird/'` 추가 (GitHub Pages 절대 경로) |

식별자(property key, 함수명, 변수명)는 그대로 유지하여 빌드/런타임에 영향이 없도록 했습니다.

---

## 📄 라이선스

이 프로젝트는 **교육 및 데모 목적**으로 자유롭게 사용할 수 있습니다 (원본 저장소 명시).

원본 3D 모델과 BGM은 각 제작자의 라이선스를 따릅니다:

- **3D 모델**: [Bee Eater](https://sketchfab.com/3d-models/bee-eater-7d9d998d873248ed9a0179b752bdf472) by [muzea.malopolska](https://sketchfab.com/muzea.malopolska) (Sketchfab Standard License)
- **배경음악**: [Metriko](https://pixabay.com/users/metriko-51027196/) (Pixabay Content License)

---

## 🙏 크레딧

- **원작**: [Sahil K](https://github.com/SahilK-027) ([@SahilK027](https://x.com/SahilK027))
- **한글화 & GitHub Pages 배포**: [sigco3111](https://github.com/sigco3111)
- **3D 모델**: [muzea.malopolska](https://sketchfab.com/muzea.malopolska) on Sketchfab
- **음악**: [Metriko](https://pixabay.com/users/metriko-51027196/) on Pixabay

---

<div align="center">

💜 **Three.js + GLSL + 한국어**로 만들었습니다.

[⬆ 맨 위로](#크리스탈-버드-crystal-bird-)

</div>
