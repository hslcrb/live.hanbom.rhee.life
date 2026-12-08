# 로컬 빌드와 운영

Node.js 22 이상. `npm ci` 뒤 `npm run dev` 또는 `npm run build`. `npm test`는 공개 GLB 구조 및 Blender 파일의 지문을 검사합니다.

Cloudflare Pages는 이 저장소의 **main**에서 `npm run build`를 실행하고 `dist/`만 공개합니다. GitHub Actions, 비밀 설정, API 서버는 필요 없습니다. 선택적으로 불러오는 GLB는 렌더용이고, `/hanbom-exterior.blend`는 별도 다운로드 버튼을 눌렀을 때만 전송합니다. 빌드는 검증한 Blender 파일만 정적 출력에 복사하고 첨부 헤더를 적용합니다.

변경 뒤에는 브라우저에서 대표 렌더·WebGL·파일 헤더를 확인하고, Pages의 배포 커밋과 운영 주소 응답을 대조합니다. 새 모델을 올릴 때는 공개 범위와 지문을 다시 검수합니다.

## 배포 뒤 확인 순서

1. Pages의 프로덕션 배포가 성공했고 소스 브랜치가 `main`이며 커밋이 의도한 GitHub 커밋과 같은지 본다.
2. 로그아웃 상태로 [운영 사이트](https://live.hanbom.rhee.life/)에 들어가 대표 렌더가 먼저 뜨고, 3D 버튼을 눌렀을 때만 GLB를 받는지 확인한다.
3. [Blender 다운로드](https://live.hanbom.rhee.life/hanbom-exterior.blend)를 받아 서버 응답과 파일의 SHA-256을 [공개 범위](PUBLICATION.md)의 값과 비교한다.
