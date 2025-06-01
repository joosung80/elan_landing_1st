You are a software architect and requirements engineer. Please create a complete **Use-case document in Korean** using the following structured input. The document should follow a rigorous, markdown-based format, using tables and numbered flows. Be sure to include edge cases, actor definitions, system vs user actions, and verification points. Do not include source code.

<actors>
- 방문자: 서비스를 탐색하고 폼을 제출하는 사용자
- 시스템: 콘텐츠 렌더링, Make.com 웹훅으로 데이터 전송 처리
</actors>

<core-flows>
1. 사용자가 사이트에 접속한다
2. ELANVITAL AI 브랜드 및 슬로건을 확인한다
3. "Our Services" 섹션에서 서비스를 탐색한다
4. "Founder 소개" 섹션에서 대표 정보를 열람한다
5. 사용자는 이름과 이메일을 입력하고 제출한다
6. 시스템은 입력값 유효성을 검사한다
7. Make.com 웹훅(`https://hook.us2.make.com/q04k1kshw95iob697pv9rtj37cc59a89`)으로 정보를 전송한다
8. 전송 성공 시 /success 페이지로 이동한다
</core-flows>

<edge-cases>
- 필수 입력 누락 → 오류 메시지 표시
- 이메일 형식 오류 → 오류 메시지
- 웹훅 응답 실패 → 재시도 유도 또는 오류 안내
</edge-cases>

<business-rules>
- 모든 입력값은 필수  
- 이메일은 형식 검증 수행  
- 시스템은 데이터를 저장하지 않고 외부로만 전송함
</business-rules>

<preconditions>
- 사용자 브라우저가 HTML/CSS/JS 지원
</preconditions>

<postconditions>
- Make.com에 사용자 정보가 전달되고, 사용자에겐 확인 메시지가 표시됨
</postconditions>

<ui-considerations>
- Hero 영역에 브랜드 이름과 슬로건 노출  
- 서비스 소개는 카드형 레이아웃  
- Founder 정보는 이력 텍스트와 이미지로 구성  
- 폼 섹션은 입력 필드, 버튼, 에러 메시지 포함
</ui-considerations>

<security-privacy>
- 민감 정보 저장 없음  
- 외부 URL에 직접 노출되지 않도록 처리  
- 프론트엔드 유효성 검증 포함
</security-privacy>

<output-formatting>
- Language: Korean  
- Use numbered steps for flows  
- Exception cases in markdown tables  
- Include “Verification:” items after key flows  
- Use pure text output (no code blocks)
