# 로컬 빌드와 운영

Node.js 22 이상. `npm ci` 뒤 `npm run dev` 또는 `npm run build`. `npm test`는 공개 GLB 구조 및 Blender 파일의 지문을 검사합니다.

Cloudflare Pages는 이 저장소의 **main**에서 `npm run build`를 실행하고 `dist/`만 공개합니다. GitHub Actions, 비밀 설정, API 서버는 필요 없습니다. 선택적으로 불러오는 GLB는 렌더용이고, `/hanbom-exterior.blend`는 별도 다운로드 버튼을 눌렀을 때만 전송합니다. 빌드는 검증한 Blender 파일만 정적 출력에 복사하고 첨부 헤더를 적용합니다.

변경 뒤에는 브라우저에서 대표 렌더·WebGL·파일 헤더를 확인하고, Pages의 배포 커밋과 운영 주소 응답을 대조합니다. 새 모델을 올릴 때는 공개 범위와 지문을 다시 검수합니다.
