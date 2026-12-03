// 아이콘(24×24 선, stroke=currentColor) + 일러스트(240×160, 색은 --i1~--i4, --ink 변수). 새 아이콘은 ICONS 배열에 {id,name,cat,svg} 한 줄 추가.
const ICONS=[
{
"id": "gear",
"name": "톱니바퀴",
"cat": "기계 부품",
"svg": "<path d=\"M19.42 10.37 L21.94 10.90 L21.94 13.10 L19.42 13.63 L18.40 16.10 L19.80 18.25 L18.25 19.80 L16.10 18.40 L13.63 19.42 L13.10 21.94 L10.90 21.94 L10.37 19.42 L7.90 18.40 L5.75 19.80 L4.20 18.25 L5.60 16.10 L4.58 13.63 L2.06 13.10 L2.06 10.90 L4.58 10.37 L5.60 7.90 L4.20 5.75 L5.75 4.20 L7.90 5.60 L10.37 4.58 L10.90 2.06 L13.10 2.06 L13.63 4.58 L16.10 5.60 L18.25 4.20 L19.80 5.75 L18.40 7.90Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"
},
{
"id": "gears",
"name": "기어 물림",
"cat": "기계 부품",
"svg": "<path d=\"M14.18 8.36 L15.96 8.73 L15.96 10.27 L14.18 10.64 L13.46 12.36 L14.46 13.88 L13.38 14.96 L11.86 13.96 L10.14 14.68 L9.77 16.46 L8.23 16.46 L7.86 14.68 L6.14 13.96 L4.62 14.96 L3.54 13.88 L4.54 12.36 L3.82 10.64 L2.04 10.27 L2.04 8.73 L3.82 8.36 L4.54 6.64 L3.54 5.12 L4.62 4.04 L6.14 5.04 L7.86 4.32 L8.23 2.54 L9.77 2.54 L10.14 4.32 L11.86 5.04 L13.38 4.04 L14.46 5.12 L13.46 6.64Z\"/><circle cx=\"9\" cy=\"9.5\" r=\"2\"/><path d=\"M20.86 15.83 L22.15 16.13 L22.15 17.47 L20.86 17.77 L20.07 19.14 L20.46 20.40 L19.29 21.08 L18.39 20.11 L16.81 20.11 L15.91 21.08 L14.74 20.40 L15.13 19.14 L14.34 17.77 L13.05 17.47 L13.05 16.13 L14.34 15.83 L15.13 14.46 L14.74 13.20 L15.91 12.52 L16.81 13.49 L18.39 13.49 L19.29 12.52 L20.46 13.20 L20.07 14.46Z\"/><circle cx=\"17.6\" cy=\"16.8\" r=\"1.2\"/>"
},
{
"id": "bolt",
"name": "볼트",
"cat": "기계 부품",
"svg": "<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"4.5\" rx=\"1\"/><path d=\"M9.5 7v13a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V7\"/><path d=\"M9.5 11l5-1.5M9.5 14.5l5-1.5M9.5 18l5-1.5\"/>"
},
{
"id": "nut",
"name": "너트",
"cat": "기계 부품",
"svg": "<path d=\"M20.23 16.75 L12.00 21.50 L3.77 16.75 L3.77 7.25 L12.00 2.50 L20.23 7.25Z\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\"/>"
},
{
"id": "washer",
"name": "와셔",
"cat": "기계 부품",
"svg": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\"/>"
},
{
"id": "spring",
"name": "스프링",
"cat": "기계 부품",
"svg": "<path d=\"M6 3.5h12L6 7.5l12 4-12 4 12 4H6\"/>"
},
{
"id": "bearing",
"name": "베어링",
"cat": "기계 부품",
"svg": "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><circle cx=\"19.00\" cy=\"12.00\" r=\"1.2\"/><circle cx=\"16.95\" cy=\"16.95\" r=\"1.2\"/><circle cx=\"12.00\" cy=\"19.00\" r=\"1.2\"/><circle cx=\"7.05\" cy=\"16.95\" r=\"1.2\"/><circle cx=\"5.00\" cy=\"12.00\" r=\"1.2\"/><circle cx=\"7.05\" cy=\"7.05\" r=\"1.2\"/><circle cx=\"12.00\" cy=\"5.00\" r=\"1.2\"/><circle cx=\"16.95\" cy=\"7.05\" r=\"1.2\"/>"
},
{
"id": "pulley",
"name": "벨트 풀리",
"cat": "기계 부품",
"svg": "<circle cx=\"7\" cy=\"12\" r=\"4.5\"/><circle cx=\"18.5\" cy=\"12\" r=\"2.8\"/><path d=\"M7 7.5l11.5 1.7M7 16.5l11.5-1.7\"/><circle cx=\"7\" cy=\"12\" r=\".8\"/><circle cx=\"18.5\" cy=\"12\" r=\".6\"/>"
},
{
"id": "screw",
"name": "나사",
"cat": "기계 부품",
"svg": "<path d=\"M7 3h10M8 3v1.5L10 7h4l2-2.5V3M10 7v9l2 5 2-5V7M10 10.5l4-1.5M10 14l4-1.5\"/>"
},
{
"id": "shaft",
"name": "단 붙은 축",
"cat": "기계 부품",
"svg": "<path d=\"M2 9.5h5v-2h9v2h6v5h-6v2H7v-2H2z\"/><path d=\"M1 12h2M5 12h2M9 12h2M13 12h2M17 12h2M21 12h2\" stroke-width=\"1\"/>"
},
{
"id": "magnet",
"name": "자석",
"cat": "기계 부품",
"svg": "<path d=\"M5 3v8a7 7 0 0 0 14 0V3h-4.5v8a2.5 2.5 0 0 1-5 0V3z\"/><path d=\"M5 7h4.5M14.5 7H19\"/>"
},
{
"id": "chip",
"name": "마이크로칩",
"cat": "기계 부품",
"svg": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.5\" y=\"9.5\" width=\"5\" height=\"5\" rx=\".5\"/><path d=\"M9 6V3M12 6V3M15 6V3M9 21v-3M12 21v-3M15 21v-3M6 9H3M6 12H3M6 15H3M21 9h-3M21 12h-3M21 15h-3\"/>"
},
{
"id": "wrench",
"name": "렌치",
"cat": "공구",
"svg": "<path d=\"M15 3a4.5 4.5 0 0 0-3.9 6.6L3.8 16.9a1.6 1.6 0 0 0 0 2.3l1 1a1.6 1.6 0 0 0 2.3 0l7.3-7.3A4.5 4.5 0 0 0 21 9l-3 1-2.5-2.5L16.5 4z\"/>"
},
{
"id": "hammer",
"name": "망치",
"cat": "공구",
"svg": "<path d=\"M4 4.5h10l4 2.5v1.5H4z\"/><rect x=\"9.5\" y=\"8.5\" width=\"3.5\" height=\"13\" rx=\"1.5\"/>"
},
{
"id": "screwdriver",
"name": "드라이버",
"cat": "공구",
"svg": "<path d=\"M13.5 3.5l7 7-3 3-7-7z\"/><path d=\"M12 12l-7.5 7.5M3 21l1.5-1.5\"/>"
},
{
"id": "drill",
"name": "전동 드릴",
"cat": "공구",
"svg": "<path d=\"M3 5.5h12a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H3z\"/><path d=\"M17 8h5M8.5 10.5L7 19.5h4.5l1.5-9M10.5 13h1.5\"/>"
},
{
"id": "caliper",
"name": "버니어 캘리퍼스",
"cat": "공구",
"svg": "<rect x=\"2\" y=\"3.5\" width=\"20\" height=\"4\" rx=\"1\"/><path d=\"M4 7.5V19l2.5-3V7.5M11 7.5V16l2.5 3V7.5M16 3.5V5M18 3.5V5M20 3.5V5\"/>"
},
{
"id": "ruler",
"name": "자",
"cat": "공구",
"svg": "<path d=\"M3 15.5L15.5 3 21 8.5 8.5 21z\"/><path d=\"M6 12.5l2.5 2.5M8.5 10l1.5 1.5M11 7.5l2.5 2.5M13.5 5l1.5 1.5\"/>"
},
{
"id": "endmill",
"name": "엔드밀",
"cat": "공구",
"svg": "<rect x=\"9\" y=\"2\" width=\"6\" height=\"8\" rx=\".8\"/><path d=\"M9 10h6v9l-3 2.5L9 19z\"/><path d=\"M9 13.5l6-2M9 17l6-2\"/>"
},
{
"id": "insert",
"name": "선삭 인서트",
"cat": "공구",
"svg": "<path d=\"M12 2.5l8 9.5-8 9.5L4 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/>"
},
{
"id": "chuck",
"name": "3조 척",
"cat": "공구",
"svg": "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.3\"/><rect x=\"10.5\" y=\"3.6\" width=\"3\" height=\"5\" rx=\".8\" transform=\"rotate(0 12 12)\"/><rect x=\"10.5\" y=\"3.6\" width=\"3\" height=\"5\" rx=\".8\" transform=\"rotate(120 12 12)\"/><rect x=\"10.5\" y=\"3.6\" width=\"3\" height=\"5\" rx=\".8\" transform=\"rotate(240 12 12)\"/>"
},
{
"id": "calculator",
"name": "계산기",
"cat": "공구",
"svg": "<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"4\" rx=\".5\"/><path d=\"M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16h.01M12 16h.01M15.5 16h.01M8.5 19h.01M12 19h.01M15.5 19h.01\" stroke-width=\"2.4\"/>"
},
{
"id": "lathe",
"name": "선반",
"cat": "장비",
"svg": "<rect x=\"3\" y=\"7\" width=\"5\" height=\"12\" rx=\".8\"/><rect x=\"8\" y=\"9.5\" width=\"2\" height=\"6\"/><rect x=\"10\" y=\"11\" width=\"6\" height=\"3\"/><path d=\"M16 12.5h3M19 19v-8.5h2V19M13 17.5l1.5-3 1.5 3zM2 19.5h20\"/>"
},
{
"id": "cnc",
"name": "CNC 머시닝센터",
"cat": "장비",
"svg": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><rect x=\"5.5\" y=\"5.5\" width=\"9\" height=\"10\" rx=\"1\"/><path d=\"M10 5.5v3.5M9.4 9h1.2L10 11.2zM18 6v6M7 18.5h7\"/><circle cx=\"18\" cy=\"16.5\" r=\"1.3\"/>"
},
{
"id": "robot",
"name": "로봇 팔",
"cat": "장비",
"svg": "<rect x=\"4\" y=\"18.5\" width=\"8\" height=\"2.5\" rx=\"1\"/><path d=\"M8 18.5L7 12M7 12l7.5-4.5M16 8.5l3 1.5M19 10l1.5-2M19 10l1 2.5\"/><circle cx=\"7\" cy=\"12\" r=\"1.8\"/><circle cx=\"14.5\" cy=\"7.5\" r=\"1.8\"/>"
},
{
"id": "conveyor",
"name": "컨베이어",
"cat": "장비",
"svg": "<rect x=\"2\" y=\"13\" width=\"20\" height=\"6\" rx=\"3\"/><circle cx=\"5\" cy=\"16\" r=\"1.2\"/><circle cx=\"12\" cy=\"16\" r=\"1.2\"/><circle cx=\"19\" cy=\"16\" r=\"1.2\"/><rect x=\"5\" y=\"7\" width=\"5\" height=\"6\" rx=\".5\"/><rect x=\"13\" y=\"9\" width=\"5\" height=\"4\" rx=\".5\"/>"
},
{
"id": "printer3d",
"name": "3D 프린터",
"cat": "장비",
"svg": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1.5\"/><path d=\"M3 8h18M11 8h2v3l-1 1.5-1-1.5zM5 18h14M9 18v-2.5l1.5-1.5h3l1.5 1.5V18\"/>"
},
{
"id": "factory",
"name": "공장",
"cat": "장비",
"svg": "<path d=\"M2 21V11l5 3v-3l5 3v-3l5 3V4h3.5v17zM2 21h20M6 17.5h2M11 17.5h2\"/>"
},
{
"id": "gauge",
"name": "압력 게이지",
"cat": "장비",
"svg": "<path d=\"M4 17.5a9 9 0 1 1 16 0z\"/><path d=\"M12 14l4-4.5M6.5 10.5l1 .8M12 6v1.3M17.5 10.5l-1 .8\"/><circle cx=\"12\" cy=\"14\" r=\"1.4\"/>"
},
{
"id": "valve",
"name": "밸브",
"cat": "장비",
"svg": "<path d=\"M2 14h6M16 14h6M2 11v6M22 11v6M8 10l8 8V10l-8 8zM12 14V6M8.5 6h7\"/>"
},
{
"id": "thermometer",
"name": "온도계",
"cat": "장비",
"svg": "<path d=\"M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z\"/><path d=\"M12 10v7\"/>"
},
{
"id": "lightning",
"name": "전기",
"cat": "장비",
"svg": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>"
},
{
"id": "helmet",
"name": "안전모",
"cat": "안전",
"svg": "<path d=\"M3.5 16.5a8.5 8.5 0 0 1 17 0\"/><rect x=\"2\" y=\"16.5\" width=\"20\" height=\"3\" rx=\"1.2\"/><path d=\"M9.5 8.5V12M14.5 8.5V12\"/>"
},
{
"id": "goggles",
"name": "보안경",
"cat": "안전",
"svg": "<path d=\"M3 9h18v5a3 3 0 0 1-3 3h-3l-1.5-2h-3L9 17H6a3 3 0 0 1-3-3z\"/><path d=\"M1 11h2M21 11h2\"/>"
},
{
"id": "glove",
"name": "안전 장갑",
"cat": "안전",
"svg": "<path d=\"M7 21v-6l-2.5-4a1.4 1.4 0 0 1 2.3-1.6L8 11V5a1.4 1.4 0 0 1 2.8 0v5V4a1.4 1.4 0 0 1 2.8 0v6V5a1.4 1.4 0 0 1 2.8 0v6V7.5a1.4 1.4 0 0 1 2.8 0V15l-2 6z\"/><path d=\"M7.5 18h9.5\"/>"
},
{
"id": "earmuff",
"name": "귀마개",
"cat": "안전",
"svg": "<path d=\"M5 13v-2a7 7 0 0 1 14 0v2\"/><rect x=\"3\" y=\"12\" width=\"4\" height=\"7\" rx=\"2\"/><rect x=\"17\" y=\"12\" width=\"4\" height=\"7\" rx=\"2\"/>"
},
{
"id": "extinguisher",
"name": "소화기",
"cat": "안전",
"svg": "<rect x=\"8\" y=\"8\" width=\"7\" height=\"13.5\" rx=\"3\"/><path d=\"M10.5 8V5h2v3M12.5 5h4M10.5 5.5C7.5 5.5 5.5 7 5 10\"/>"
},
{
"id": "warning",
"name": "주의",
"cat": "안전",
"svg": "<path d=\"M12 3L2 20.5h20z\"/><path d=\"M12 9.5v5M12 17.5h.01\"/>"
},
{
"id": "firstaid",
"name": "구급상자",
"cat": "안전",
"svg": "<rect x=\"3\" y=\"6.5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M9 6.5V4.5h6v2M12 10.5v6M9 13.5h6\"/>"
},
{
"id": "noentry",
"name": "출입 금지",
"cat": "안전",
"svg": "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M7 12h10\" stroke-width=\"3\"/>"
},
{
"id": "shield",
"name": "안전 확인",
"cat": "안전",
"svg": "<path d=\"M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z\"/><path d=\"M8.5 12l2.5 2.5L15.5 9.5\"/>"
},
{
"id": "bulb",
"name": "아이디어",
"cat": "수업·사무",
"svg": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z\"/>"
},
{
"id": "checklist",
"name": "체크리스트",
"cat": "수업·사무",
"svg": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M7.5 8l1.2 1.2L11 7M13 8h4M7.5 13l1.2 1.2L11 12M13 13h4M8 18h1M13 18h4\"/>"
},
{
"id": "timer",
"name": "타이머",
"cat": "수업·사무",
"svg": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M10 2h4M12 2v4M12 13.5V9.5M18.5 6.5l1.3-1.3\"/>"
},
{
"id": "trophy",
"name": "트로피",
"cat": "수업·사무",
"svg": "<path d=\"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4.5A2.5 2.5 0 0 0 7 10M17 6h2.5A2.5 2.5 0 0 1 17 10M12 14v4\"/><rect x=\"8.5\" y=\"18\" width=\"7\" height=\"3\" rx=\".5\"/>"
},
{
"id": "gradcap",
"name": "졸업모",
"cat": "수업·사무",
"svg": "<path d=\"M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v5\"/>"
},
{
"id": "book",
"name": "책",
"cat": "수업·사무",
"svg": "<path d=\"M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14\"/>"
},
{
"id": "blueprint",
"name": "도면",
"cat": "수업·사무",
"svg": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1.5\"/><path d=\"M7 15V9h5v3h5v3zM7 17.5h10\"/>"
},
{
"id": "chart",
"name": "성장 그래프",
"cat": "수업·사무",
"svg": "<path d=\"M3 3v18h18\"/><path d=\"M7 15l4-4 3 3 6-6M16 8h4v4\"/>"
},
{
"id": "video",
"name": "영상",
"cat": "수업·사무",
"svg": "<rect x=\"2.5\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M16.5 10l5-3v10l-5-3\"/>"
},
{
"id": "mic",
"name": "마이크",
"cat": "수업·사무",
"svg": "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7\"/>"
}
];
const ILLUSTS=[
{
"id": "il_cnc",
"name": "CNC 실습실",
"svg": "<rect x=\"0\" y=\"0\" width=\"240\" height=\"160\" rx=\"16\" fill=\"var(--i4)\"/>\n<rect x=\"18\" y=\"128\" width=\"204\" height=\"10\" rx=\"5\" fill=\"var(--ink)\" opacity=\".15\"/>\n<rect x=\"30\" y=\"30\" width=\"110\" height=\"98\" rx=\"10\" fill=\"var(--i1)\"/><rect x=\"42\" y=\"42\" width=\"62\" height=\"54\" rx=\"6\" fill=\"#fff\" opacity=\".9\"/>\n<rect x=\"70\" y=\"42\" width=\"6\" height=\"22\" fill=\"var(--ink)\" opacity=\".7\"/><path d=\"M69 64h8l-4 8z\" fill=\"var(--i3)\"/><rect x=\"52\" y=\"80\" width=\"42\" height=\"10\" rx=\"2\" fill=\"var(--i2)\"/>\n<rect x=\"112\" y=\"44\" width=\"18\" height=\"40\" rx=\"4\" fill=\"#fff\" opacity=\".35\"/><circle cx=\"121\" cy=\"54\" r=\"4\" fill=\"var(--i3)\"/><circle cx=\"121\" cy=\"68\" r=\"4\" fill=\"#fff\"/>\n<circle cx=\"182\" cy=\"62\" r=\"14\" fill=\"#f3c9a8\"/><path d=\"M166 60a16 16 0 0 1 32 0z\" fill=\"var(--i3)\"/><rect x=\"162\" y=\"56\" width=\"40\" height=\"6\" rx=\"3\" fill=\"var(--i3)\"/>\n<path d=\"M162 128v-34a20 20 0 0 1 40 0v34z\" fill=\"var(--i2)\"/><path d=\"M164 100l-22-8\" stroke=\"#f3c9a8\" stroke-width=\"8\" stroke-linecap=\"round\"/>"
},
{
"id": "il_idea",
"name": "아이디어 번쩍",
"svg": "<rect x=\"0\" y=\"0\" width=\"240\" height=\"160\" rx=\"16\" fill=\"var(--i4)\"/>\n<g fill=\"var(--i2)\" opacity=\".9\"><path fill-rule=\"evenodd\" d=\"M82.66 100.05 L89.88 101.36 L89.88 106.64 L82.66 107.95 L80.65 114.12 L85.73 119.43 L82.63 123.70 L76.01 120.52 L70.76 124.33 L71.74 131.61 L66.73 133.24 L63.24 126.77 L56.76 126.77 L53.27 133.24 L48.26 131.61 L49.24 124.33 L43.99 120.52 L37.37 123.70 L34.27 119.43 L39.35 114.12 L37.34 107.95 L30.12 106.64 L30.12 101.36 L37.34 100.05 L39.35 93.88 L34.27 88.57 L37.37 84.30 L43.99 87.48 L49.24 83.67 L48.26 76.39 L53.27 74.76 L56.76 81.23 L63.24 81.23 L66.73 74.76 L71.74 76.39 L70.76 83.67 L76.01 87.48 L82.63 84.30 L85.73 88.57 L80.65 93.88Z\"/><circle fill=\"var(--i4)\" cx=\"60\" cy=\"104\" r=\"9\"/></g>\n<g fill=\"var(--i1)\"><path d=\"M192.65 106.79 L197.88 107.81 L197.88 112.19 L192.65 113.21 L190.63 118.09 L193.61 122.50 L190.50 125.61 L186.09 122.63 L181.21 124.65 L180.19 129.88 L175.81 129.88 L174.79 124.65 L169.91 122.63 L165.50 125.61 L162.39 122.50 L165.37 118.09 L163.35 113.21 L158.12 112.19 L158.12 107.81 L163.35 106.79 L165.37 101.91 L162.39 97.50 L165.50 94.39 L169.91 97.37 L174.79 95.35 L175.81 90.12 L180.19 90.12 L181.21 95.35 L186.09 97.37 L190.50 94.39 L193.61 97.50 L190.63 101.91Z\"/><circle fill=\"var(--i4)\" cx=\"178\" cy=\"110\" r=\"6\"/></g>\n<path d=\"M120 20a30 30 0 0 0-17 55c3 2 5 6 5 10v4h24v-4c0-4 2-8 5-10a30 30 0 0 0-17-55z\" fill=\"var(--i3)\"/>\n<rect x=\"108\" y=\"94\" width=\"24\" height=\"7\" rx=\"3\" fill=\"var(--ink)\" opacity=\".55\"/><rect x=\"111\" y=\"104\" width=\"18\" height=\"6\" rx=\"3\" fill=\"var(--ink)\" opacity=\".55\"/>\n<path d=\"M120 4v8M84 18l6 6M156 18l-6 6M74 50h8M158 50h8\" stroke=\"var(--i3)\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
},
{
"id": "il_safety",
"name": "안전 제일",
"svg": "<rect x=\"0\" y=\"0\" width=\"240\" height=\"160\" rx=\"16\" fill=\"var(--i4)\"/>\n<path d=\"M120 18l58 20v40c0 34-26 58-58 68-32-10-58-34-58-68V38z\" fill=\"var(--i1)\"/>\n<path d=\"M120 30l46 16v32c0 27-20 46-46 55z\" fill=\"#fff\" opacity=\".15\"/>\n<path d=\"M78 92a42 42 0 0 1 84 0z\" fill=\"var(--i3)\"/><rect x=\"70\" y=\"90\" width=\"100\" height=\"12\" rx=\"6\" fill=\"var(--i3)\"/><rect x=\"114\" y=\"52\" width=\"12\" height=\"40\" rx=\"4\" fill=\"#fff\" opacity=\".35\"/>\n<path d=\"M98 122l14 12 30-28\" stroke=\"#fff\" stroke-width=\"10\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
},
{
"id": "il_growth",
"name": "성장 그래프",
"svg": "<rect x=\"0\" y=\"0\" width=\"240\" height=\"160\" rx=\"16\" fill=\"var(--i4)\"/>\n<rect x=\"34\" y=\"96\" width=\"26\" height=\"40\" rx=\"5\" fill=\"var(--i2)\"/><rect x=\"72\" y=\"76\" width=\"26\" height=\"60\" rx=\"5\" fill=\"var(--i2)\"/><rect x=\"110\" y=\"56\" width=\"26\" height=\"80\" rx=\"5\" fill=\"var(--i1)\"/><rect x=\"148\" y=\"36\" width=\"26\" height=\"100\" rx=\"5\" fill=\"var(--i1)\"/>\n<path d=\"M30 88l40-22 38-14 46-26\" stroke=\"var(--i3)\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M138 18l24 6-12 20z\" fill=\"var(--i3)\"/>\n<path d=\"M188 104h28v10a14 14 0 0 1-28 0z\" fill=\"var(--i3)\"/><rect x=\"198\" y=\"126\" width=\"8\" height=\"8\" fill=\"var(--i3)\"/><rect x=\"190\" y=\"134\" width=\"24\" height=\"6\" rx=\"2\" fill=\"var(--ink)\" opacity=\".6\"/>\n<rect x=\"24\" y=\"136\" width=\"196\" height=\"4\" rx=\"2\" fill=\"var(--ink)\" opacity=\".3\"/>"
}
];
