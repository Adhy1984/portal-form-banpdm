(function () {
  'use strict';

      var nttBgEl = document.getElementById('nttBgLayer');
      if (nttBgEl && !nttBgEl.children.length) {
        nttBgEl.innerHTML = "    <!-- TEMA 1: SABANA & TENUN TIMOR-SUMBA (DEFAULT) -->\n    <div class=\"ntt-scene ntt-scene-sabana\">\n    <!-- 1. Dasar Krem Sabana + Tekstur Tenun Ikat -->\n    <svg class=\"ntt-bg-base\" viewBox=\"0 0 1200 800\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <pattern id=\"nttTenunPattern\" width=\"76\" height=\"76\" patternUnits=\"userSpaceOnUse\">\n          <g fill=\"none\" stroke-width=\"1.4\">\n            <path d=\"M38 4 L72 38 L38 72 L4 38 Z\" stroke=\"#B45309\" stroke-opacity=\"0.11\"/>\n            <path d=\"M38 15 L61 38 L38 61 L15 38 Z\" stroke=\"#9A3412\" stroke-opacity=\"0.09\"/>\n            <path d=\"M38 26 L50 38 L38 50 L26 38 Z\" stroke=\"#D97706\" stroke-opacity=\"0.11\"/>\n            <circle cx=\"38\" cy=\"38\" r=\"2.5\" fill=\"#B45309\" fill-opacity=\"0.11\"/>\n          </g>\n        </pattern>\n      </defs>\n      <rect width=\"1200\" height=\"800\" fill=\"url(#nttTenunPattern)\"/>\n    </svg>\n\n    <!-- 2. Gelombang Terracotta Atas Penuh -->\n    <svg class=\"ntt-bg-top-wave\" viewBox=\"0 0 1440 240\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"nttTerracottaGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"30%\">\n          <stop offset=\"0%\" stop-color=\"#B94B1D\"/>\n          <stop offset=\"55%\" stop-color=\"#CC662C\"/>\n          <stop offset=\"100%\" stop-color=\"#D98236\"/>\n        </linearGradient>\n        <linearGradient id=\"nttGoldRibbon\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"#E5A93C\"/>\n          <stop offset=\"100%\" stop-color=\"#F6CE6B\"/>\n        </linearGradient>\n        <pattern id=\"nttTenunLight\" width=\"64\" height=\"64\" patternUnits=\"userSpaceOnUse\">\n          <g fill=\"none\" stroke=\"#FFF3D6\" stroke-width=\"1.3\" stroke-opacity=\"0.20\">\n            <path d=\"M32 4 L60 32 L32 60 L4 32 Z\"/>\n            <path d=\"M32 14 L50 32 L32 50 L14 32 Z\"/>\n            <circle cx=\"32\" cy=\"32\" r=\"2\" fill=\"#FFF3D6\" fill-opacity=\"0.24\" stroke=\"none\"/>\n          </g>\n        </pattern>\n      </defs>\n      <path d=\"M0,0 L1320,0 C1060,92 700,185 0,218 Z\" fill=\"url(#nttTerracottaGrad)\"/>\n      <path d=\"M0,0 L1320,0 C1060,92 700,185 0,218 Z\" fill=\"url(#nttTenunLight)\"/>\n      <path d=\"M0,218 C700,185 1060,92 1320,0 L1365,0 C1095,104 720,200 0,232 Z\" fill=\"url(#nttGoldRibbon)\" opacity=\"0.92\"/>\n    </svg>\n\n    <!-- 3. Pita Tenun Sudut Kiri & Kanan Atas -->\n    <svg class=\"ntt-bg-corner-left\" viewBox=\"0 0 150 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M0,0 L145,0 L0,145 Z\" fill=\"#7C2D12\" opacity=\"0.94\"/>\n      <path d=\"M12,0 L128,0 L0,128 L0,110 L110,0 Z\" fill=\"#FDE68A\" opacity=\"0.78\"/>\n    </svg>\n    <svg class=\"ntt-bg-corner-right\" viewBox=\"0 0 150 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M5,0 L150,0 L150,145 Z\" fill=\"#9A3412\" opacity=\"0.90\"/>\n      <path d=\"M22,0 L40,0 L150,110 L150,128 Z\" fill=\"#FDE68A\" opacity=\"0.78\"/>\n    </svg>\n\n    <!-- 3b. Awan Sabana & Kawanan Burung Terbang -->\n    <svg class=\"ntt-cloud ntt-cloud-1\" viewBox=\"0 0 220 80\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M36,62 C18,62 10,50 16,38 C20,28 32,24 44,28 C52,12 74,6 92,16 C106,6 134,8 144,24 C162,20 184,30 186,46 C198,48 206,56 198,62 Z\" fill=\"#FFFDF7\" stroke=\"#F6CE6B\" stroke-width=\"1.2\" stroke-opacity=\"0.45\"/>\n    </svg>\n    <svg class=\"ntt-cloud ntt-cloud-2\" viewBox=\"0 0 220 80\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M40,60 C22,60 16,48 22,38 C28,28 42,26 52,30 C64,14 90,12 106,24 C122,16 146,22 152,36 C168,34 182,44 180,56 C182,58 176,60 166,60 Z\" fill=\"#FFFDF7\" stroke=\"#F6CE6B\" stroke-width=\"1\" stroke-opacity=\"0.4\"/>\n    </svg>\n\n    <svg class=\"ntt-bird ntt-bird-1\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#7C3F23\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path d=\"M4,18 Q17,4 30,17 Q43,4 56,18\"/>\n      </g>\n    </svg>\n    <svg class=\"ntt-bird ntt-bird-2\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#8B4A2B\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path d=\"M5,18 Q18,5 30,17 Q42,5 55,18\"/>\n      </g>\n    </svg>\n    <svg class=\"ntt-bird ntt-bird-3\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#9A5330\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path d=\"M6,18 Q18,6 30,17 Q42,6 54,18\"/>\n      </g>\n    </svg>\n\n    <!-- 4. Bukit Sabana NTT Bagian Bawah -->\n    <svg class=\"ntt-bg-bottom-hills\" viewBox=\"0 0 1440 170\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"nttHill1\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"#D57A3D\" stop-opacity=\"0.38\"/>\n          <stop offset=\"50%\" stop-color=\"#E6A95C\" stop-opacity=\"0.32\"/>\n          <stop offset=\"100%\" stop-color=\"#C8632C\" stop-opacity=\"0.38\"/>\n        </linearGradient>\n        <linearGradient id=\"nttHill2\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"#8B4513\" stop-opacity=\"0.24\"/>\n          <stop offset=\"100%\" stop-color=\"#C45B28\" stop-opacity=\"0.30\"/>\n        </linearGradient>\n      </defs>\n      <path d=\"M0,45 Q280,-10 560,42 T1120,34 Q1290,16 1440,50 L1440,170 L0,170 Z\" fill=\"url(#nttHill1)\"/>\n      <path d=\"M0,88 Q360,30 740,88 T1440,78 L1440,170 L0,170 Z\" fill=\"url(#nttHill2)\"/>\n      <path d=\"M0,132 Q410,98 820,136 T1440,126 L1440,170 L0,170 Z\" fill=\"#5D7C3C\" fill-opacity=\"0.30\"/>\n    </svg>\n\n    <!-- 5. Rumah Adat Mbaru Niang (Terjangkar Kiri Bawah) -->\n    <svg class=\"ntt-bg-mbaru\" viewBox=\"0 0 330 165\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g fill=\"#7C3F23\" opacity=\"0.82\">\n        <polygon points=\"82,8 14,132 150,132\" fill=\"#8B4A2B\"/>\n        <polygon points=\"82,8 28,132 136,132\" fill=\"#6F371C\" opacity=\"0.45\"/>\n        <rect x=\"26\" y=\"132\" width=\"112\" height=\"28\" rx=\"3\" fill=\"#5C2D16\"/>\n        <polygon points=\"205,42 158,136 252,136\" fill=\"#9A5330\"/>\n        <rect x=\"166\" y=\"136\" width=\"78\" height=\"22\" rx=\"3\" fill=\"#6D371B\"/>\n        <polygon points=\"292,70 258,142 326,142\" fill=\"#A9623A\"/>\n        <rect x=\"265\" y=\"142\" width=\"54\" height=\"16\" rx=\"2\" fill=\"#7A4223\"/>\n      </g>\n    </svg>\n\n    <!-- 6. Alat Musik Sasando NTT (Jelas & Beranimasi di Kanan Bawah) -->\n    <svg class=\"ntt-bg-sasando\" viewBox=\"0 0 185 215\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"sasandoHaikGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n          <stop offset=\"0%\" stop-color=\"#FDF0C9\"/>\n          <stop offset=\"55%\" stop-color=\"#EBC073\"/>\n          <stop offset=\"100%\" stop-color=\"#C98A3B\"/>\n        </linearGradient>\n        <linearGradient id=\"sasandoBambooGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"#78350F\"/>\n          <stop offset=\"50%\" stop-color=\"#B45309\"/>\n          <stop offset=\"100%\" stop-color=\"#6D310D\"/>\n        </linearGradient>\n      </defs>\n\n      <!-- Notasi Nada Emas Mengalun dari Senar Sasando -->\n      <g class=\"sasando-note sasando-note-1\" fill=\"#D97706\">\n        <path d=\"M52,58 V38 L66,35 V53\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <ellipse cx=\"48\" cy=\"58\" rx=\"5\" ry=\"3.6\" transform=\"rotate(-18 48 58)\"/>\n        <ellipse cx=\"62\" cy=\"54\" rx=\"5\" ry=\"3.6\" transform=\"rotate(-18 62 54)\"/>\n      </g>\n      <g class=\"sasando-note sasando-note-2\" fill=\"#C45B28\">\n        <path d=\"M126,64 V44 L138,48\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <ellipse cx=\"122\" cy=\"64\" rx=\"4.8\" ry=\"3.5\" transform=\"rotate(-18 122 64)\"/>\n      </g>\n      <g class=\"sasando-note sasando-note-3\" fill=\"#D98C2B\">\n        <path d=\"M88,48 V30 L99,33\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <ellipse cx=\"84\" cy=\"48\" rx=\"4.6\" ry=\"3.4\" transform=\"rotate(-18 84 48)\"/>\n      </g>\n\n      <!-- Kipas Daun Lontar (Haik) Sasando -->\n      <path d=\"M36,196 C10,136 28,58 104,22 C146,56 164,132 126,196 Z\" fill=\"url(#sasandoHaikGrad)\" stroke=\"#7C2D12\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n      <!-- Garis Lipatan Kipas Lontar -->\n      <path d=\"M44,186 C28,136 42,74 96,34\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"1.2\" stroke-opacity=\"0.55\"/>\n      <path d=\"M56,190 C46,140 58,82 100,40\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"1.2\" stroke-opacity=\"0.55\"/>\n      <path d=\"M118,188 C142,140 136,80 108,36\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"1.2\" stroke-opacity=\"0.55\"/>\n\n      <!-- Tabung Bambu Tengah & Ruas -->\n      <rect x=\"82\" y=\"34\" width=\"16\" height=\"164\" rx=\"7\" fill=\"url(#sasandoBambooGrad)\" stroke=\"#451A03\" stroke-width=\"1.5\"/>\n      <line x1=\"82\" y1=\"76\" x2=\"98\" y2=\"76\" stroke=\"#FDE68A\" stroke-width=\"1.5\" stroke-opacity=\"0.7\"/>\n      <line x1=\"82\" y1=\"124\" x2=\"98\" y2=\"124\" stroke=\"#FDE68A\" stroke-width=\"1.5\" stroke-opacity=\"0.7\"/>\n      <line x1=\"82\" y1=\"168\" x2=\"98\" y2=\"168\" stroke=\"#FDE68A\" stroke-width=\"1.5\" stroke-opacity=\"0.7\"/>\n\n      <!-- Senar Sasando Beranimasi Getar & Kilau Emas -->\n      <line class=\"sasando-str sasando-str-1\" x1=\"48\" y1=\"90\" x2=\"83\" y2=\"180\" stroke-linecap=\"round\"/>\n      <line class=\"sasando-str sasando-str-2\" x1=\"60\" y1=\"70\" x2=\"85\" y2=\"180\" stroke-linecap=\"round\"/>\n      <line class=\"sasando-str sasando-str-3\" x1=\"72\" y1=\"54\" x2=\"87\" y2=\"180\" stroke-linecap=\"round\"/>\n      <line class=\"sasando-str sasando-str-4\" x1=\"104\" y1=\"52\" x2=\"93\" y2=\"180\" stroke-linecap=\"round\"/>\n      <line class=\"sasando-str sasando-str-5\" x1=\"118\" y1=\"68\" x2=\"95\" y2=\"180\" stroke-linecap=\"round\"/>\n      <line class=\"sasando-str sasando-str-2\" x1=\"132\" y1=\"88\" x2=\"97\" y2=\"180\" stroke-linecap=\"round\"/>\n\n      <!-- Aksen Bunga Kamboja di Pangkal Kanan Bawah -->\n      <g transform=\"translate(132, 182)\">\n        <ellipse cx=\"0\" cy=\"-9\" rx=\"5.5\" ry=\"9\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1\"/>\n        <ellipse cx=\"9\" cy=\"-2\" rx=\"9\" ry=\"5.5\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1\"/>\n        <ellipse cx=\"6\" cy=\"8\" rx=\"6\" ry=\"8.5\" transform=\"rotate(-25 6 8)\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1\"/>\n        <ellipse cx=\"-6\" cy=\"8\" rx=\"6\" ry=\"8.5\" transform=\"rotate(25 -6 8)\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1\"/>\n        <ellipse cx=\"-9\" cy=\"-2\" rx=\"9\" ry=\"5.5\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1\"/>\n        <circle cx=\"0\" cy=\"0\" r=\"4.5\" fill=\"#F59E0B\"/>\n      </g>\n    </svg>\n    </div>\n\n    <!-- TEMA 2: SENJA LABUAN BAJO & PULAU KOMODO -->\n    <div class=\"ntt-scene ntt-scene-komodo\">\n      <svg class=\"ntt-bg-base\" viewBox=\"0 0 1200 800\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n        <circle class=\"ntt-sun-pulse\" cx=\"930\" cy=\"245\" r=\"76\" fill=\"#F59E0B\" fill-opacity=\"0.22\"/>\n        <circle class=\"ntt-sun-pulse\" cx=\"930\" cy=\"245\" r=\"52\" fill=\"#EA580C\" fill-opacity=\"0.26\"/>\n      </svg>\n      <svg class=\"ntt-bg-top-wave\" viewBox=\"0 0 1440 240\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <linearGradient id=\"komodoTopGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"30%\">\n            <stop offset=\"0%\" stop-color=\"#7C2D12\"/>\n            <stop offset=\"52%\" stop-color=\"#C2410C\"/>\n            <stop offset=\"100%\" stop-color=\"#F59E0B\"/>\n          </linearGradient>\n        </defs>\n        <path d=\"M0,0 L1350,0 C1060,96 680,180 0,214 Z\" fill=\"url(#komodoTopGrad)\" opacity=\"0.92\"/>\n        <path d=\"M0,214 C680,180 1060,96 1350,0 L1390,0 C1100,108 705,196 0,228 Z\" fill=\"#FDE68A\" opacity=\"0.88\"/>\n      </svg>\n      <!-- Burung Laut Senja -->\n      <svg class=\"ntt-bird ntt-bird-1\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M4,18 Q17,4 30,17 Q43,4 56,18\"/></g>\n      </svg>\n      <svg class=\"ntt-bird ntt-bird-2\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.3\" stroke-linecap=\"round\"><path d=\"M5,18 Q18,5 30,17 Q42,5 55,18\"/></g>\n      </svg>\n      <!-- Gugus Bukit Pulau Padar & Komodo -->\n      <svg class=\"ntt-bg-bottom-hills\" viewBox=\"0 0 1440 185\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,120 Q160,30 330,96 Q470,55 620,122 L0,185 Z\" fill=\"#9A3412\" fill-opacity=\"0.34\"/>\n        <path d=\"M780,126 Q980,35 1170,98 Q1310,48 1440,105 L1440,185 L780,185 Z\" fill=\"#7C2D12\" fill-opacity=\"0.30\"/>\n      </svg>\n      <!-- Perahu Layar Phinisi Berlayar -->\n      <svg class=\"ntt-phinisi\" viewBox=\"0 0 220 140\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g fill=\"#6D2812\" stroke=\"#451A03\" stroke-width=\"1.4\" stroke-linejoin=\"round\">\n          <path d=\"M24,106 L192,106 L172,126 L44,126 Z\" fill=\"#78350F\"/>\n          <line x1=\"78\" y1=\"22\" x2=\"78\" y2=\"106\" stroke=\"#451A03\" stroke-width=\"3\"/>\n          <line x1=\"134\" y1=\"12\" x2=\"134\" y2=\"106\" stroke=\"#451A03\" stroke-width=\"3.2\"/>\n          <path d=\"M78,24 L126,96 L78,96 Z\" fill=\"#FEF3C7\" fill-opacity=\"0.92\"/>\n          <path d=\"M134,14 L182,92 L134,92 Z\" fill=\"#FDE68A\" fill-opacity=\"0.94\"/>\n          <path d=\"M30,100 L74,42 L74,98 Z\" fill=\"#FDBA74\" fill-opacity=\"0.88\"/>\n        </g>\n      </svg>\n      <!-- Ombak Laut Labuan Bajo Beranimasi -->\n      <svg class=\"ntt-wave-track-slow\" viewBox=\"0 0 2880 140\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,65 Q180,32 360,65 T720,65 T1080,65 T1440,65 T1800,65 T2160,65 T2520,65 T2880,65 L2880,140 L0,140 Z\" fill=\"#0F766E\" fill-opacity=\"0.34\"/>\n      </svg>\n      <svg class=\"ntt-wave-track\" viewBox=\"0 0 2880 120\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,58 Q180,82 360,58 T720,58 T1080,58 T1440,58 T1800,58 T2160,58 T2520,58 T2880,58 L2880,120 L0,120 Z\" fill=\"#0D9488\" fill-opacity=\"0.38\"/>\n      </svg>\n    </div>\n\n    <!-- TEMA 3: DANAU TIGA WARNA KELIMUTU FLORES -->\n    <div class=\"ntt-scene ntt-scene-kelimutu\">\n      <svg class=\"ntt-bg-top-wave\" viewBox=\"0 0 1440 240\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <linearGradient id=\"kelimutuTopGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"30%\">\n            <stop offset=\"0%\" stop-color=\"#065F46\"/>\n            <stop offset=\"55%\" stop-color=\"#0D9488\"/>\n            <stop offset=\"100%\" stop-color=\"#14B8A6\"/>\n          </linearGradient>\n        </defs>\n        <path d=\"M0,0 L1320,0 C1050,92 690,180 0,214 Z\" fill=\"url(#kelimutuTopGrad)\" opacity=\"0.9\"/>\n        <path d=\"M0,214 C690,180 1050,92 1320,0 L1360,0 C1085,104 715,194 0,228 Z\" fill=\"#A7F3D0\" opacity=\"0.85\"/>\n      </svg>\n      <svg class=\"ntt-cloud ntt-cloud-1\" viewBox=\"0 0 220 80\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M36,62 C18,62 10,50 16,38 C20,28 32,24 44,28 C52,12 74,6 92,16 C106,6 134,8 144,24 C162,20 184,30 186,46 C198,48 206,56 198,62 Z\" fill=\"#FFFFFF\" stroke=\"#99F6E4\" stroke-width=\"1.2\" stroke-opacity=\"0.6\"/>\n      </svg>\n      <svg class=\"ntt-bird ntt-bird-1\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#065F46\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M4,18 Q17,4 30,17 Q43,4 56,18\"/></g>\n      </svg>\n      <svg class=\"ntt-bird ntt-bird-3\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"2.3\" stroke-linecap=\"round\"><path d=\"M6,18 Q18,6 30,17 Q42,6 54,18\"/></g>\n      </svg>\n      <!-- Puncak Kawah & Tiga Warna Danau Kelimutu -->\n      <svg class=\"ntt-bg-bottom-hills\" viewBox=\"0 0 1440 190\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,130 L240,55 L460,115 L720,40 L980,118 L1220,58 L1440,126 L1440,190 L0,190 Z\" fill=\"#065F46\" fill-opacity=\"0.28\"/>\n        <ellipse class=\"ntt-crater-glow\" cx=\"255\" cy=\"142\" rx=\"135\" ry=\"22\" fill=\"#0EA5E9\" fill-opacity=\"0.42\"/>\n        <ellipse class=\"ntt-crater-glow\" cx=\"725\" cy=\"138\" rx=\"150\" ry=\"24\" fill=\"#10B981\" fill-opacity=\"0.45\"/>\n        <ellipse class=\"ntt-crater-glow\" cx=\"1185\" cy=\"144\" rx=\"135\" ry=\"22\" fill=\"#134E4A\" fill-opacity=\"0.38\"/>\n        <path d=\"M0,152 Q360,122 720,154 T1440,148 L1440,190 L0,190 Z\" fill=\"#047857\" fill-opacity=\"0.28\"/>\n      </svg>\n      <!-- Kabut Pegunungan Bergerak -->\n      <svg class=\"ntt-mist-1\" viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M20,45 Q90,15 170,38 T330,36 Q350,48 320,56 L30,56 Q10,54 20,45 Z\" fill=\"#FFFFFF\" fill-opacity=\"0.58\"/>\n      </svg>\n      <svg class=\"ntt-mist-2\" viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M24,46 Q110,18 190,42 T338,38 Q352,50 324,58 L32,58 Z\" fill=\"#ECFDF5\" fill-opacity=\"0.56\"/>\n      </svg>\n    </div>\n\n    <!-- TEMA 4: MALAM BERBINTANG DESA ADAT WAE REBO -->\n    <div class=\"ntt-scene ntt-scene-waerebo\">\n      <!-- Bintang Berkelip & Bulan Sabit -->\n      <svg class=\"ntt-bg-base\" viewBox=\"0 0 1200 800\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M1045,86 A44,44 0 1,0 1094,142 A35,35 0 1,1 1045,86 Z\" fill=\"#FEF08A\" fill-opacity=\"0.92\"/>\n        <circle class=\"ntt-star\" cx=\"180\" cy=\"95\" r=\"2.6\" fill=\"#FEF9C3\"/>\n        <circle class=\"ntt-star ntt-star-d1\" cx=\"320\" cy=\"64\" r=\"3\" fill=\"#FDE68A\"/>\n        <circle class=\"ntt-star ntt-star-d2\" cx=\"490\" cy=\"112\" r=\"2.2\" fill=\"#FEF9C3\"/>\n        <circle class=\"ntt-star ntt-star-d3\" cx=\"655\" cy=\"72\" r=\"2.8\" fill=\"#FDE68A\"/>\n        <circle class=\"ntt-star ntt-star-d1\" cx=\"810\" cy=\"108\" r=\"2.4\" fill=\"#FEF9C3\"/>\n        <circle class=\"ntt-star ntt-star-d2\" cx=\"930\" cy=\"58\" r=\"3.1\" fill=\"#FDE68A\"/>\n        <circle class=\"ntt-star ntt-star-d3\" cx=\"1125\" cy=\"155\" r=\"2.3\" fill=\"#FEF9C3\"/>\n      </svg>\n      <svg class=\"ntt-bg-top-wave\" viewBox=\"0 0 1440 220\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,0 L1280,0 C990,74 610,138 0,164 Z\" fill=\"#1E293B\" fill-opacity=\"0.58\"/>\n        <path d=\"M0,164 C610,138 990,74 1280,0 L1320,0 C1020,86 635,152 0,178 Z\" fill=\"#F59E0B\" fill-opacity=\"0.55\"/>\n      </svg>\n      <!-- Gunung & Rumah Kerucut Wae Rebo Bercahaya Lentera -->\n      <svg class=\"ntt-bg-bottom-hills\" viewBox=\"0 0 1440 175\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,80 Q320,18 680,82 T1440,68 L1440,175 L0,175 Z\" fill=\"#1E2B4D\" fill-opacity=\"0.52\"/>\n      </svg>\n      <svg class=\"ntt-bg-mbaru\" viewBox=\"0 0 330 165\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g>\n          <polygon points=\"82,8 14,132 150,132\" fill=\"#1E293B\"/>\n          <rect x=\"26\" y=\"132\" width=\"112\" height=\"28\" rx=\"3\" fill=\"#0F172A\"/>\n          <rect class=\"ntt-lantern-glow\" x=\"70\" y=\"137\" width=\"22\" height=\"16\" rx=\"3\" fill=\"#FBBF24\"/>\n          <polygon points=\"205,42 158,136 252,136\" fill=\"#273654\"/>\n          <rect x=\"166\" y=\"136\" width=\"78\" height=\"22\" rx=\"3\" fill=\"#1E293B\"/>\n          <rect class=\"ntt-lantern-glow\" x=\"197\" y=\"140\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#FDE047\"/>\n          <polygon points=\"292,70 258,142 326,142\" fill=\"#334155\"/>\n          <rect x=\"265\" y=\"142\" width=\"54\" height=\"16\" rx=\"2\" fill=\"#1E293B\"/>\n        </g>\n      </svg>\n      <!-- Kunang-kunang Emas Mengapung -->\n      <span class=\"ntt-firefly ntt-ff-1\"></span>\n      <span class=\"ntt-firefly ntt-ff-2\"></span>\n      <span class=\"ntt-firefly ntt-ff-3\"></span>\n      <span class=\"ntt-firefly ntt-ff-4\"></span>\n      <span class=\"ntt-firefly ntt-ff-5\"></span>\n    </div>\n\n    <!-- TEMA 5: TENUN IKAT MAUMERE & LAUT SAWU -->\n    <div class=\"ntt-scene ntt-scene-tenunlaut\">\n      <svg class=\"ntt-bg-base\" viewBox=\"0 0 1200 800\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <pattern id=\"maumerePattern\" width=\"80\" height=\"80\" patternUnits=\"userSpaceOnUse\">\n            <g fill=\"none\" stroke-width=\"1.3\">\n              <path d=\"M40 6 L74 40 L40 74 L6 40 Z\" stroke=\"#1D4ED8\" stroke-opacity=\"0.11\"/>\n              <path d=\"M40 20 L60 40 L40 60 L20 40 Z\" stroke=\"#0284C7\" stroke-opacity=\"0.12\"/>\n              <circle cx=\"40\" cy=\"40\" r=\"2.4\" fill=\"#D97706\" fill-opacity=\"0.18\"/>\n            </g>\n          </pattern>\n        </defs>\n        <rect width=\"1200\" height=\"800\" fill=\"url(#maumerePattern)\"/>\n      </svg>\n      <svg class=\"ntt-bg-top-wave\" viewBox=\"0 0 1440 240\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <linearGradient id=\"sawuTopGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"30%\">\n            <stop offset=\"0%\" stop-color=\"#1E3A8A\"/>\n            <stop offset=\"55%\" stop-color=\"#0284C7\"/>\n            <stop offset=\"100%\" stop-color=\"#0EA5E9\"/>\n          </linearGradient>\n        </defs>\n        <path d=\"M0,0 L1340,0 C1050,94 690,182 0,214 Z\" fill=\"url(#sawuTopGrad)\" opacity=\"0.93\"/>\n        <path d=\"M0,214 C690,182 1050,94 1340,0 L1382,0 C1090,104 715,196 0,228 Z\" fill=\"#FACC15\" opacity=\"0.88\"/>\n      </svg>\n      <!-- Burung Camar Laut Sawu -->\n      <svg class=\"ntt-bird ntt-bird-1\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#1E40AF\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M4,18 Q17,4 30,17 Q43,4 56,18\"/></g>\n      </svg>\n      <svg class=\"ntt-bird ntt-bird-2\" viewBox=\"0 0 60 32\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g class=\"ntt-bird-wings\" fill=\"none\" stroke=\"#0369A1\" stroke-width=\"2.3\" stroke-linecap=\"round\"><path d=\"M5,18 Q18,5 30,17 Q42,5 55,18\"/></g>\n      </svg>\n      <!-- Lumba-lumba & Perahu Tradisional Nelayan Sawu -->\n      <svg class=\"ntt-dolphin\" viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M12,44 C26,18 56,14 78,34 C84,39 88,40 94,38 C86,44 76,46 68,42 C54,34 38,34 22,46 Z\" fill=\"#0369A1\" fill-opacity=\"0.72\"/>\n      </svg>\n      <svg class=\"ntt-perahu-sawu\" viewBox=\"0 0 180 120\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M22,84 L158,84 L138,104 L42,104 Z\" fill=\"#92400E\"/>\n        <line x1=\"90\" y1=\"18\" x2=\"90\" y2=\"84\" stroke=\"#451A03\" stroke-width=\"3\"/>\n        <path d=\"M90,22 L144,78 L90,78 Z\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.4\"/>\n        <path d=\"M42,78 L86,34 L86,78 Z\" fill=\"#FDE68A\"/>\n      </svg>\n      <!-- Ombak Laut Sawu -->\n      <svg class=\"ntt-wave-track-slow\" viewBox=\"0 0 2880 140\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,62 Q180,28 360,62 T720,62 T1080,62 T1440,62 T1800,62 T2160,62 T2520,62 T2880,62 L2880,140 L0,140 Z\" fill=\"#0284C7\" fill-opacity=\"0.30\"/>\n      </svg>\n      <svg class=\"ntt-wave-track\" viewBox=\"0 0 2880 120\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M0,56 Q180,82 360,56 T720,56 T1080,56 T1440,56 T1800,56 T2160,56 T2520,56 T2880,56 L2880,120 L0,120 Z\" fill=\"#1D4ED8\" fill-opacity=\"0.28\"/>\n      </svg>\n    </div>";
      }

  var rawInitForm = document.body.getAttribute('data-initial-form') || '';
  var rawInitAdmin = document.body.getAttribute('data-initial-admin') || '';
  var rawInitTab = document.body.getAttribute('data-initial-tab') || '';
  var rawWebAppUrl = document.body.getAttribute('data-webapp-url') || '';
  if (rawInitForm.charAt(0) === '<') rawInitForm = '';
  if (rawInitAdmin.charAt(0) === '<') rawInitAdmin = '';
  if (rawInitTab.charAt(0) === '<') rawInitTab = '';
  if (rawWebAppUrl.charAt(0) === '<') rawWebAppUrl = '';

  function parseSafeAttrJson(str) {
    if (!str) return '';
    try {
      return JSON.parse(str);
    } catch (e) {
      return str;
    }
  }

  function readStoredAdminToken() {
    try {
      return localStorage.getItem('banpdm_admin_token') || sessionStorage.getItem('banpdm_admin_token') || '';
    } catch (e) {
      return sessionStorage.getItem('banpdm_admin_token') || '';
    }
  }

  function saveAdminTokenStorage(token) {
    try { localStorage.setItem('banpdm_admin_token', token || ''); } catch (e) {}
    try { sessionStorage.setItem('banpdm_admin_token', token || ''); } catch (e) {}
  }

  function clearAdminTokenStorage() {
    try { localStorage.removeItem('banpdm_admin_token'); } catch (e) {}
    try { sessionStorage.removeItem('banpdm_admin_token'); } catch (e) {}
  }

  var urlSearchParams = new URLSearchParams(window.location.search || '');
  var INITIAL_FORM_ID = String(parseSafeAttrJson(rawInitForm) || urlSearchParams.get('form') || '').trim();
  var OPEN_ADMIN_ON_BOOT = (String(parseSafeAttrJson(rawInitAdmin) || urlSearchParams.get('admin') || '').trim() === '1');
  var INITIAL_ADMIN_TAB = String(parseSafeAttrJson(rawInitTab) || urlSearchParams.get('tab') || '').trim().toLowerCase();
  var SERVER_WEBAPP_URL = String(parseSafeAttrJson(rawWebAppUrl) || '').trim();
  var DEFAULT_GAS_API_URL = 'https://script.google.com/macros/s/AKfycbxrc7fyGHsmmA97CYyUz879QHhMRBBpL1VWAp4a5akpwjQNNi2Vdg2FTfDAsLIFA7M1/exec';

  var state = {
    view: 'public',
    adminTab: 'forms',
    adminToken: readStoredAdminToken(),
    adminUsername: '',
    adminDisplayName: '',
    adminRole: 'Admin',
    adminGoogleEmails: '',
    usersList: [],
    isPinConfigured: true,
    isUsernameConfigured: true,
    selectedPublicForm: null,
    lastSubmittedFormId: '',
    builderFields: [],
    activeShareForm: null,
    signaturePads: {},
    pdfFiles: {},
    imageFiles: {},
    compressingCount: 0,
    brandClickCount: 0,
    brandClickTimer: null,
    serverOffsetMs: 0,
    countdownIntervalId: null,
    adminLastActivityMs: 0,
    adminLastPingMs: 0,
    adminSessionIntervalId: null,
    confirmCallback: null,
    formQuery: { search: '', statusFilter: 'ALL', limit: 12, offset: 0 },
    rekapQuery: { formId: '', search: '', dateFrom: '', dateTo: '', limit: 15, offset: 0 },
    activityQuery: { search: '', roleFilter: 'ALL', dateFrom: '', dateTo: '', limit: 20, offset: 0 }
  };

  var NTT_THEMES = [
    {
      id: 'ntt-sabana',
      name: 'Sabana & Tenun Timor-Sumba',
      desc: 'Awan, burung terbang, Mbaru Niang & Sasando bergetar',
      swatch: 'linear-gradient(135deg, #B94B1D 0%, #E5A93C 48%, #FAF0DD 100%)'
    },
    {
      id: 'ntt-komodo',
      name: 'Senja Labuan Bajo & Komodo',
      desc: 'Perahu Phinisi berlayar, ombak berkilau & burung senja',
      swatch: 'linear-gradient(135deg, #9A3412 0%, #F59E0B 52%, #0D9488 100%)'
    },
    {
      id: 'ntt-kelimutu',
      name: 'Danau Tiga Warna Kelimutu',
      desc: 'Kabut gunung Flores bergeser & riak kawah tiga warna',
      swatch: 'linear-gradient(135deg, #065F46 0%, #0EA5E9 55%, #10B981 100%)'
    },
    {
      id: 'ntt-malam-waerebo',
      name: 'Malam Berbintang Wae Rebo',
      desc: 'Bintang berkelip, kunang-kunang emas & lentera adat',
      swatch: 'linear-gradient(135deg, #1E293B 0%, #4338CA 52%, #FBBF24 100%)'
    },
    {
      id: 'ntt-tenun-laut',
      name: 'Tenun Ikat Maumere & Laut Sawu',
      desc: 'Ombak biru Sawu, lumba-lumba, perahu & camar laut',
      swatch: 'linear-gradient(135deg, #1E3A8A 0%, #0284C7 55%, #FACC15 100%)'
    }
  ];

  var THEME_STORAGE_KEY = 'banpdm_tema_aktif';

  function isValidThemeId(themeId) {
    for (var i = 0; i < NTT_THEMES.length; i++) {
      if (NTT_THEMES[i].id === themeId) return true;
    }
    return false;
  }

  function readStoredThemeId() {
    try {
      var saved = localStorage.getItem(THEME_STORAGE_KEY) || '';
      return isValidThemeId(saved) ? saved : '';
    } catch (e) {
      return '';
    }
  }

  function saveStoredThemeId(themeId) {
    if (!isValidThemeId(themeId)) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch (e) {}
  }

  // Client-side In-Memory Cache untuk perpindahan menu instan (0 detik)
  var appCache = {
    settings: {
      namaInstansi: 'BAN PDM PROVINSI NUSA TENGGARA TIMUR',
      subjudulInstansi: 'Portal Formulir & Daftar Hadir Digital',
      logoData: '',
      temaAktif: readStoredThemeId(),
      googleClientId: ''
    },
    publicForms: null,
    adminDashboard: null,
    responsesByKey: {}
  };

  function buildAppUrl(paramsObj) {
    var base = (hasGasBackend() && SERVER_WEBAPP_URL) ? SERVER_WEBAPP_URL : window.location.pathname;
    var parts = [];
    for (var k in paramsObj) {
      if (paramsObj.hasOwnProperty(k) && paramsObj[k] !== undefined && paramsObj[k] !== null && paramsObj[k] !== '') {
        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(paramsObj[k])));
      }
    }
    return parts.length ? (base + '?' + parts.join('&')) : base;
  }

  function isNewTabClickEvent(e) {
    return Boolean(e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (typeof e.button === 'number' && e.button !== 0)));
  }

  function updateMenuLinkHrefs() {
    var pubBtn = document.getElementById('navBtnPublic');
    var admBtn = document.getElementById('navBtnAdmin');
    if (pubBtn) pubBtn.setAttribute('href', buildAppUrl({ view: 'public' }));
    if (admBtn) admBtn.setAttribute('href', buildAppUrl({ admin: '1' }));
    var tabs = document.querySelectorAll('[data-admin-tab]');
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i].getAttribute('data-admin-tab');
      tabs[i].setAttribute('href', buildAppUrl({ admin: '1', tab: t }));
    }
  }

  /* ======================================================================
   * UTILITIES: ESCAPING, LOGO BAN PDM DEFAULT, TOAST, MODAL, GAS BRIDGE
   * ====================================================================== */

  function escHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasGasBackend() {
    return typeof google !== 'undefined' && google.script && google.script.run;
  }

  function getGasApiUrl() {
    if (typeof window.BANPDM_CONFIG !== 'undefined' && window.BANPDM_CONFIG && window.BANPDM_CONFIG.apiUrl) {
      return String(window.BANPDM_CONFIG.apiUrl).trim();
    }
    return '/api/rpc';
  }

  function hasRemoteApi() {
    return !hasGasBackend() && Boolean(getGasApiUrl()) && window.location.protocol !== 'file:';
  }

  function hasBackendAvailable() {
    return hasGasBackend() || hasRemoteApi();
  }

  function callGas(fnName, arg, onSuccess, onFailure) {
    if (hasGasBackend()) {
      var runner = google.script.run
        .withSuccessHandler(function (res) {
          if (onSuccess) onSuccess(res);
        })
        .withFailureHandler(function (err) {
          var msg = (err && err.message) ? err.message : String(err || 'Terjadi kesalahan pada server.');
          if (onFailure) onFailure(new Error(msg));
        });
      if (arg !== undefined) {
        runner[fnName](arg);
      } else {
        runner[fnName]();
      }
      return;
    }

    if (!hasRemoteApi()) {
      if (onFailure) onFailure(new Error('Backend API belum aktif di mode pratinjau lokal.'));
      return;
    }

    var payload = { action: fnName };
    if (arg !== undefined) {
      payload.arg = arg;
    }

    fetch(getGasApiUrl(), {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error('Gagal terhubung ke server database (HTTP ' + resp.status + ').');
        }
        return resp.json();
      })
      .then(function (data) {
        if (!data || !data.ok) {
          throw new Error((data && data.error) ? data.error : 'Terjadi kesalahan pada server.');
        }
        if (onSuccess) onSuccess(data.result);
      })
      .catch(function (err) {
        var msg = (err && err.message) ? err.message : String(err || 'Koneksi ke server database gagal.');
        if (onFailure) onFailure(new Error(msg));
      });
  }

  function getDefaultBanPdmLogoHtml() {
    var logoSrc = hasGasBackend()
      ? 'https://portal-form-banpdm.vercel.app/logo-banpdm.png'
      : 'logo-banpdm.png';
    return '<img src="' + escHtml(logoSrc) + '" alt="Logo BAN-PDM" style="max-width:100%; max-height:100%; object-fit:contain;">';
  }

  function renderLogoInto(el, logoData) {
    if (!el) return;
    if (logoData) {
      el.innerHTML = '<img src="' + escHtml(logoData) + '" alt="Logo BAN-PDM">';
    } else {
      el.innerHTML = getDefaultBanPdmLogoHtml();
    }
  }

  function applyThemeToUi(themeId, keepLoading) {
    var bgLayer = document.getElementById('nttBgLayer');
    if (!bgLayer) return;
    var valid = isValidThemeId(themeId);
    if (valid) {
      bgLayer.setAttribute('data-theme', themeId);
    } else if (!keepLoading) {
      bgLayer.setAttribute('data-theme', 'ntt-sabana');
    } else {
      bgLayer.removeAttribute('data-theme');
    }
    if (keepLoading) {
      bgLayer.setAttribute('data-theme-loading', 'true');
    } else {
      bgLayer.removeAttribute('data-theme-loading');
    }
  }

  function applySettingsToUi(keepLoading) {
    var s = appCache.settings || {};
    var keep = Boolean(keepLoading);
    var title = s.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR';
    var sub = s.subjudulInstansi || '';
    document.getElementById('navBrandTitle').textContent = title;
    document.getElementById('navBrandSubtitle').textContent = sub;
    renderLogoInto(document.getElementById('navLogoContainer'), s.logoData);
    renderLogoInto(document.getElementById('loginLogoContainer'), s.logoData);
    renderLogoInto(document.getElementById('publicFormLogo'), s.logoData);
    renderLogoInto(document.getElementById('settingLogoPreview'), s.logoData);
    renderLogoInto(document.getElementById('loadingLogoContainer'), s.logoData);
    renderLogoInto(document.getElementById('overlayLoadingLogoContainer'), s.logoData);
    document.getElementById('publicFormInstansi').textContent = title;
    if (!keep && isValidThemeId(s.temaAktif)) {
      saveStoredThemeId(s.temaAktif);
    }
    var resolvedTheme = isValidThemeId(s.temaAktif) ? s.temaAktif : readStoredThemeId();
    applyThemeToUi(resolvedTheme || (keep ? '' : 'ntt-sabana'), keep);
  }

  var globalLoadingDepth = 0;

  function setGlobalDataLoading(isLoading, message) {
    var overlay = document.getElementById('globalLoadingOverlay');
    var labelEl = document.getElementById('globalLoadingText');
    if (!overlay) return;
    if (isLoading) {
      globalLoadingDepth++;
      if (labelEl) labelEl.textContent = message || 'Memuat data...';
      overlay.classList.remove('hidden');
    } else {
      globalLoadingDepth = Math.max(0, globalLoadingDepth - 1);
      if (globalLoadingDepth === 0) {
        overlay.classList.add('hidden');
      }
    }
  }

  function showToast(message, type) {
    var wrap = document.getElementById('toastContainer');
    var item = document.createElement('div');
    item.className = 'toast' + (type === 'success' ? ' toast-success' : (type === 'error' ? ' toast-error' : ''));
    item.textContent = message;
    wrap.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 3800);
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  function askConfirm(title, message, onOk) {
    document.getElementById('confirmModalTitle').textContent = title || 'Konfirmasi';
    document.getElementById('confirmModalMessage').textContent = message || 'Apakah Anda yakin?';
    state.confirmCallback = onOk;
    openModal('confirmModal');
  }

  function setButtonBusy(btn, busy, busyLabel, normalHtml) {
    if (!btn) return;
    if (busy) {
      if (!btn.getAttribute('data-orig-html')) {
        btn.setAttribute('data-orig-html', btn.innerHTML);
      }
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> ' + escHtml(busyLabel || 'Memproses...');
    } else {
      btn.disabled = false;
      var orig = normalHtml || btn.getAttribute('data-orig-html');
      if (orig) btn.innerHTML = orig;
    }
  }

  function getFieldTypeLabel(tipe) {
    var map = {
      text: 'Teks Singkat',
      textarea: 'Paragraf Panjang',
      number: 'Angka',
      date: 'Tanggal',
      email: 'Email',
      tel: 'No. HP / WhatsApp',
      select: 'Pilihan Dropdown',
      radio: 'Pilihan Tunggal',
      checkbox: 'Kotak Centang',
      signature: 'Tanda Tangan Digital',
      pdf: 'Upload File PDF',
      image: 'Upload Gambar / Foto'
    };
    return map[tipe] || 'Teks';
  }

  var MAX_PDF_BYTES = 1 * 1024 * 1024;
  var MAX_IMAGE_BYTES = 300 * 1024;
  var externalScriptPromises = {};

  function formatBytesLabel(bytes) {
    var b = Number(bytes) || 0;
    if (b >= 1024 * 1024) {
      return (b / (1024 * 1024)).toFixed(2).replace(/\.00$/, '') + ' MB';
    }
    return Math.max(1, Math.round(b / 1024)) + ' KB';
  }

  function blobToDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function (ev) { resolve(ev.target.result); };
      reader.onerror = function () { reject(new Error('Gagal membaca file di browser.')); };
      reader.readAsDataURL(blob);
    });
  }

  function loadExternalScriptOnce(url) {
    if (externalScriptPromises[url]) return externalScriptPromises[url];
    externalScriptPromises[url] = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () {
        delete externalScriptPromises[url];
        reject(new Error('Gagal memuat pustaka kompresi dari CDN. Periksa koneksi internet Anda.'));
      };
      document.head.appendChild(script);
    });
    return externalScriptPromises[url];
  }

  function ensurePdfCompressionLibs() {
    var tasks = [];
    if (!window.PDFLib) {
      tasks.push(loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js'));
    }
    if (!window.pdfjsLib) {
      tasks.push(
        loadExternalScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js').then(function () {
          if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          }
        })
      );
    }
    return Promise.all(tasks);
  }

  function compressImageClientSide(file) {
    var validMime = /^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '');
    if (file.size <= MAX_IMAGE_BYTES && validMime) {
      return blobToDataUrl(file).then(function (dataUrl) {
        return {
          rawFile: file,
          dataUrl: dataUrl,
          fileName: file.name || 'foto.jpg',
          originalSize: file.size,
          finalSize: file.size,
          wasCompressed: false
        };
      });
    }

    return new Promise(function (resolve, reject) {
      var objUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(objUrl);
        var presets = [
          { maxDim: 1600, quality: 0.82 },
          { maxDim: 1280, quality: 0.72 },
          { maxDim: 1024, quality: 0.62 },
          { maxDim: 840, quality: 0.52 },
          { maxDim: 680, quality: 0.42 },
          { maxDim: 540, quality: 0.34 }
        ];
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        var idx = 0;

        function tryNextPreset() {
          if (idx >= presets.length) {
            canvas.width = 0;
            canvas.height = 0;
            reject(new Error('Ukuran gambar masih melebihi 300 KB setelah dikompresi otomatis. Gunakan gambar yang lebih kecil.'));
            return;
          }
          var p = presets[idx++];
          var w = img.naturalWidth || img.width || 1000;
          var h = img.naturalHeight || img.height || 1000;
          var ratio = Math.min(1, p.maxDim / Math.max(w, h));
          var tw = Math.max(1, Math.round(w * ratio));
          var th = Math.max(1, Math.round(h * ratio));
          canvas.width = tw;
          canvas.height = th;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, tw, th);
          ctx.drawImage(img, 0, 0, tw, th);

          canvas.toBlob(function (blob) {
            if (!blob) {
              tryNextPreset();
              return;
            }
            if (blob.size <= MAX_IMAGE_BYTES) {
              canvas.width = 0;
              canvas.height = 0;
              var baseName = String(file.name || 'foto').replace(/\.[^.]+$/, '');
              var finalFile = new File([blob], baseName + '.jpg', { type: 'image/jpeg' });
              blobToDataUrl(finalFile).then(function (dataUrl) {
                resolve({
                  rawFile: finalFile,
                  dataUrl: dataUrl,
                  fileName: finalFile.name,
                  originalSize: file.size,
                  finalSize: finalFile.size,
                  wasCompressed: true
                });
              }, reject);
            } else {
              tryNextPreset();
            }
          }, 'image/jpeg', p.quality);
        }
        tryNextPreset();
      };
      img.onerror = function () {
        URL.revokeObjectURL(objUrl);
        reject(new Error('Gagal memproses file gambar di browser.'));
      };
      img.src = objUrl;
    });
  }

  function compressPdfClientSide(file, onProgress) {
    if (file.size <= MAX_PDF_BYTES) {
      return blobToDataUrl(file).then(function (dataUrl) {
        return {
          rawFile: file,
          dataUrl: dataUrl,
          fileName: file.name || 'dokumen.pdf',
          originalSize: file.size,
          finalSize: file.size,
          wasCompressed: false
        };
      });
    }

    var origBuffer;
    return file.arrayBuffer().then(function (buf) {
      origBuffer = buf;
      if (onProgress) onProgress('Menyiapkan kompresi PDF di browser...');
      return ensurePdfCompressionLibs();
    }).then(function () {
      if (onProgress) onProgress('Mengoptimalkan struktur PDF...');
      return window.PDFLib.PDFDocument.load(origBuffer.slice(0));
    }).then(function (srcDoc) {
      return srcDoc.save({ useObjectStreams: true });
    }).then(function (repackBytes) {
      if (repackBytes && repackBytes.byteLength <= MAX_PDF_BYTES) {
        var outFile = new File([repackBytes], file.name || 'dokumen.pdf', { type: 'application/pdf' });
        return blobToDataUrl(outFile).then(function (dataUrl) {
          return {
            rawFile: outFile,
            dataUrl: dataUrl,
            fileName: outFile.name,
            originalSize: file.size,
            finalSize: outFile.size,
            wasCompressed: true
          };
        });
      }

      // Tahap 2: Kompresi adaptif halaman PDF via PDF.js + Canvas + PDFLib
      return window.pdfjsLib.getDocument({ data: origBuffer.slice(0) }).promise.then(function (pdfDoc) {
        var numPages = pdfDoc.numPages || 1;
        var tiers = [
          { scale: 1.35, quality: 0.72 },
          { scale: 1.12, quality: 0.58 },
          { scale: 0.92, quality: 0.45 },
          { scale: 0.75, quality: 0.34 }
        ];
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');

        function runTier(tierIdx) {
          if (tierIdx >= tiers.length) {
            canvas.width = 0;
            canvas.height = 0;
            if (pdfDoc && pdfDoc.destroy) { try { pdfDoc.destroy(); } catch (e) {} }
            throw new Error('Ukuran PDF masih melebihi 1 MB setelah dikompresi otomatis. Kurangi jumlah halaman atau kecilkan file terlebih dahulu.');
          }
          var tier = tiers[tierIdx];
          return window.PDFLib.PDFDocument.create().then(function (outPdf) {
            var pageNum = 1;
            function processNextPage() {
              if (pageNum > numPages) {
                return outPdf.save({ useObjectStreams: true }).then(function (outBytes) {
                  if (outBytes.byteLength <= MAX_PDF_BYTES) {
                    canvas.width = 0;
                    canvas.height = 0;
                    if (pdfDoc && pdfDoc.destroy) { try { pdfDoc.destroy(); } catch (e) {} }
                    var compressedFile = new File([outBytes], file.name || 'dokumen.pdf', { type: 'application/pdf' });
                    return blobToDataUrl(compressedFile).then(function (dataUrl) {
                      return {
                        rawFile: compressedFile,
                        dataUrl: dataUrl,
                        fileName: compressedFile.name,
                        originalSize: file.size,
                        finalSize: compressedFile.size,
                        wasCompressed: true
                      };
                    });
                  }
                  return runTier(tierIdx + 1);
                });
              }
              if (onProgress) {
                onProgress('Mengompresi PDF (hal. ' + pageNum + '/' + numPages + ', tahap ' + (tierIdx + 1) + ')...');
              }
              var curPageIdx = pageNum++;
              return pdfDoc.getPage(curPageIdx).then(function (page) {
                var baseVp = page.getViewport({ scale: 1 });
                var renderVp = page.getViewport({ scale: tier.scale });
                canvas.width = Math.max(1, Math.floor(renderVp.width));
                canvas.height = Math.max(1, Math.floor(renderVp.height));
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                return page.render({ canvasContext: ctx, viewport: renderVp }).promise.then(function () {
                  return new Promise(function (resBlob) {
                    canvas.toBlob(resBlob, 'image/jpeg', tier.quality);
                  });
                }).then(function (jpegBlob) {
                  return jpegBlob.arrayBuffer();
                }).then(function (jpegBuf) {
                  return outPdf.embedJpg(jpegBuf);
                }).then(function (embeddedJpg) {
                  var newPage = outPdf.addPage([baseVp.width, baseVp.height]);
                  newPage.drawImage(embeddedJpg, { x: 0, y: 0, width: baseVp.width, height: baseVp.height });
                  return processNextPage();
                });
              });
            }
            return processNextPage();
          });
        }

        return runTier(0);
      });
    }, function (err) {
      var msg = (err && err.message) ? err.message : '';
      if (msg.indexOf('encrypted') !== -1 || msg.indexOf('password') !== -1) {
        throw new Error('File PDF terkunci password tidak dapat dikompresi otomatis. Gunakan PDF tanpa password atau di bawah 1 MB.');
      }
      throw err;
    });
  }

  /* ======================================================================
   * BOOTSTRAP & ROUTING
   * ====================================================================== */

  function bootstrap() {
    var hasCachedTheme = Boolean(readStoredThemeId());
    applySettingsToUi(hasBackendAvailable() && !hasCachedTheme);

    if (!hasBackendAvailable()) {
      document.getElementById('previewModeBanner').classList.remove('hidden');
      document.getElementById('loadingView').classList.add('hidden');
      appCache.publicForms = [];
      renderPublicList();
      switchView('public');
      return;
    }

    callGas(
      'getPublicBootstrap',
      INITIAL_FORM_ID,
      function (res) {
        document.getElementById('loadingView').classList.add('hidden');
        if (res.settings) {
          appCache.settings = res.settings;
          applySettingsToUi(false);
        } else {
          applyThemeToUi((appCache.settings && appCache.settings.temaAktif) || readStoredThemeId() || 'ntt-sabana', false);
        }
        if (res.adminUsername) {
          state.adminUsername = res.adminUsername;
        }
        if (res.serverNowMs) {
          state.serverOffsetMs = Number(res.serverNowMs) - Date.now();
        }
        if (res.webAppUrl) {
          SERVER_WEBAPP_URL = res.webAppUrl;
        }
        updateMenuLinkHrefs();
        state.isPinConfigured = Boolean(res.isPinConfigured);
        state.isUsernameConfigured = Boolean(res.isUsernameConfigured);
        appCache.publicForms = res.activeForms || [];

        if (INITIAL_FORM_ID) {
          if (res.selectedForm && res.selectedForm.status === 'Aktif') {
            openPublicForm(res.selectedForm);
          } else {
            showToast('Formulir yang diminta tidak tersedia atau sedang ditutup.', 'error');
            renderPublicList();
          }
        } else {
          renderPublicList();
        }
        switchView('public');

        if (OPEN_ADMIN_ON_BOOT) {
          enterAdminFlow();
        }
      },
      function (err) {
        document.getElementById('loadingView').classList.add('hidden');
        applyThemeToUi((appCache.settings && appCache.settings.temaAktif) || readStoredThemeId() || 'ntt-sabana', false);
        showToast(err.message, 'error');
      }
    );
  }

  function switchView(targetView) {
    state.view = targetView;
    document.getElementById('navOverflowMenu').classList.remove('open');

    var navPublic = document.getElementById('navBtnPublic');
    var navAdmin = document.getElementById('navBtnAdmin');
    var publicEl = document.getElementById('publicView');
    var loginEl = document.getElementById('adminLoginView');
    var adminEl = document.getElementById('adminView');

    publicEl.classList.toggle('hidden', targetView !== 'public');
    loginEl.classList.toggle('hidden', targetView !== 'adminLogin');
    adminEl.classList.toggle('hidden', targetView !== 'admin');

    if (navPublic) {
      navPublic.classList.toggle('active', targetView === 'public');
    }
    if (navAdmin) {
      navAdmin.classList.toggle('active', targetView === 'admin' || targetView === 'adminLogin');
    }
  }

  /* ======================================================================
   * PUBLIC FORM LIST, RENDERING, SIGNATURE PAD & SUBMIT
   * ====================================================================== */

  function getServerNowMs() {
    return Date.now() + (state.serverOffsetMs || 0);
  }

  function computeCountdownParts(targetIso) {
    if (!targetIso) return null;
    var targetMs = new Date(targetIso).getTime();
    if (isNaN(targetMs)) return null;
    var diff = targetMs - getServerNowMs();
    if (diff <= 0) {
      return { expired: true, diff: 0, days: 0, hours: 0, mins: 0, secs: 0 };
    }
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    return { expired: false, diff: diff, days: days, hours: hours, mins: mins, secs: secs };
  }

  function pad2(n) {
    return n < 10 ? ('0' + n) : String(n);
  }

  function formatReadableDeadline(isoStr) {
    if (!isoStr) return '';
    var d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return pad2(d.getDate()) + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function toLocalDatetimeInputValue(isoStr) {
    if (!isoStr) return '';
    var d = new Date(isoStr);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function localDatetimeInputToOffsetIso(localVal) {
    if (!localVal) return '';
    var d = new Date(localVal);
    if (isNaN(d.getTime())) return '';
    var offMin = -d.getTimezoneOffset();
    var sign = offMin >= 0 ? '+' : '-';
    var absMin = Math.abs(offMin);
    var offStr = sign + pad2(Math.floor(absMin / 60)) + ':' + pad2(absMin % 60);
    return localVal + ':00' + offStr;
  }

  function startLiveCountdownTicker() {
    if (state.countdownIntervalId) {
      clearInterval(state.countdownIntervalId);
      state.countdownIntervalId = null;
    }

    function tick() {
      // Update mini timer pills di daftar form
      var pills = document.querySelectorAll('[data-countdown-target]');
      for (var i = 0; i < pills.length; i++) {
        var target = pills[i].getAttribute('data-countdown-target');
        var p = computeCountdownParts(target);
        if (!p) continue;
        if (p.expired) {
          pills[i].className = 'timer-pill-mini urgent';
          pills[i].textContent = 'Waktu Habis (Ditutup)';
          var btn = pills[i].closest('.card') ? pills[i].closest('.card').querySelector('[data-open-form]') : null;
          if (btn) {
            btn.disabled = true;
            btn.textContent = 'Formulir Ditutup';
          }
        } else {
          pills[i].className = 'timer-pill-mini' + (p.diff <= 300000 ? ' urgent' : '');
          var txt = (p.days > 0 ? (p.days + 'h ') : '') + pad2(p.hours) + ':' + pad2(p.mins) + ':' + pad2(p.secs);
          pills[i].textContent = 'Sisa Waktu: ' + txt;
        }
      }

      // Update banner timer di halaman pengisian form
      if (state.view === 'public' && state.selectedPublicForm && state.selectedPublicForm.batasWaktu &&
          !document.getElementById('publicFormPane').classList.contains('hidden')) {
        var fp = computeCountdownParts(state.selectedPublicForm.batasWaktu);
        var banner = document.getElementById('publicFormTimerBanner');
        var digitsWrap = document.getElementById('publicFormTimerDigits');
        var formEl = document.getElementById('dynamicPublicForm');
        var expBox = document.getElementById('publicExpiredBox');

        if (fp && fp.expired) {
          banner.classList.add('hidden');
          formEl.classList.add('hidden');
          expBox.classList.remove('hidden');
          appCache.publicForms = null;
          appCache.adminDashboard = null;
        } else if (fp) {
          banner.classList.remove('hidden');
          banner.classList.toggle('urgent', fp.diff <= 300000);
          var unitsHtml = '';
          if (fp.days > 0) {
            unitsHtml += '<div class="timer-unit"><div class="timer-num">' + fp.days + '</div><div class="timer-lbl">Hari</div></div>';
          }
          unitsHtml += '<div class="timer-unit"><div class="timer-num">' + pad2(fp.hours) + '</div><div class="timer-lbl">Jam</div></div>' +
            '<div class="timer-unit"><div class="timer-num">' + pad2(fp.mins) + '</div><div class="timer-lbl">Menit</div></div>' +
            '<div class="timer-unit"><div class="timer-num">' + pad2(fp.secs) + '</div><div class="timer-lbl">Detik</div></div>';
          digitsWrap.innerHTML = unitsHtml;
        }
      }
    }

    tick();
    state.countdownIntervalId = setInterval(tick, 1000);
  }

  function renderPublicList() {
    document.getElementById('publicFormPane').classList.add('hidden');
    document.getElementById('publicSuccessPane').classList.add('hidden');
    document.getElementById('publicListPane').classList.remove('hidden');

    var grid = document.getElementById('publicFormsGrid');
    var forms = appCache.publicForms || [];

    if (!forms.length) {
      grid.innerHTML = '<div class="card" style="grid-column:1/-1;"><div class="card-body empty-state">' +
        '<div style="font-weight:700; color:var(--text-main); margin-bottom:6px;">Belum Ada Formulir Aktif</div>' +
        '<div>Silakan masuk ke Panel Admin untuk membuat atau mengaktifkan formulir.</div>' +
        '</div></div>';
      return;
    }

    var html = '';
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      var desc = f.deskripsi ? escHtml(f.deskripsi) : 'Klik tombol di bawah untuk mengisi formulir ini.';
      var timerBadge = f.batasWaktu
        ? '<div class="timer-pill-mini" data-countdown-target="' + escHtml(f.batasWaktu) + '">Memuat timer...</div>'
        : '';
      html += '<div class="card card-interactive">' +
        '<div class="card-body" style="display:flex; flex-direction:column; height:100%; justify-content:space-between; gap:14px;">' +
          '<div>' +
            '<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">' +
              '<span class="badge badge-navy">' + escHtml(f.kategori) + '</span>' +
              '<span style="font-size:11.5px; color:var(--text-light);">' + escHtml(f.formId) + '</span>' +
            '</div>' +
            '<h2 style="font-size:17px; font-weight:700; color:var(--text-main); margin-bottom:6px;">' + escHtml(f.judul) + '</h2>' +
            '<p style="font-size:13.5px; color:var(--text-muted); line-height:1.5;">' + desc + '</p>' +
            timerBadge +
          '</div>' +
          '<a href="' + escHtml(buildAppUrl({ form: f.formId })) + '" class="btn btn-primary" data-open-form="' + escHtml(f.formId) + '" style="width:100%;">' +
            'Isi Formulir' +
          '</a>' +
        '</div>' +
      '</div>';
    }
    grid.innerHTML = html;
    startLiveCountdownTicker();
  }

  function openPublicForm(form) {
    state.selectedPublicForm = form;
    state.signaturePads = {};
    state.pdfFiles = {};
    state.imageFiles = {};
    state.compressingCount = 0;

    document.getElementById('publicListPane').classList.add('hidden');
    document.getElementById('publicSuccessPane').classList.add('hidden');
    document.getElementById('publicFormPane').classList.remove('hidden');

    document.getElementById('publicFormTitle').textContent = form.judul;
    document.getElementById('publicFormCategory').textContent = form.kategori;
    document.getElementById('publicFormDesc').textContent = form.deskripsi || '';
    renderLogoInto(document.getElementById('publicFormLogo'), appCache.settings.logoData);

    var timerBanner = document.getElementById('publicFormTimerBanner');
    var expiredBox = document.getElementById('publicExpiredBox');
    var formEl = document.getElementById('dynamicPublicForm');
    var timerCheck = form.batasWaktu ? computeCountdownParts(form.batasWaktu) : null;

    if (timerCheck && timerCheck.expired) {
      timerBanner.classList.add('hidden');
      formEl.classList.add('hidden');
      expiredBox.classList.remove('hidden');
      return;
    }

    expiredBox.classList.add('hidden');
    formEl.classList.remove('hidden');
    if (form.batasWaktu && timerCheck) {
      document.getElementById('publicFormDeadlineLabel').textContent = 'Tutup otomatis: ' + formatReadableDeadline(form.batasWaktu);
      timerBanner.classList.remove('hidden');
    } else {
      timerBanner.classList.add('hidden');
    }

    var container = document.getElementById('dynamicFieldsContainer');
    var fields = form.kolom || [];
    container.innerHTML = buildFormFieldsHtml(fields, false);

    // Inisialisasi seluruh kanvas tanda tangan
    for (var j = 0; j < fields.length; j++) {
      if (fields[j].tipe === 'signature') {
        initSignaturePad('sig_' + fields[j].id, fields[j].id);
      }
    }
    startLiveCountdownTicker();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function buildFormFieldsHtml(fields, isPreview) {
    var list = fields || [];
    if (!list.length) {
      return isPreview
        ? '<div class="empty-state" style="padding:20px;">Formulir ini belum memiliki kolom pertanyaan.</div>'
        : '';
    }
    var prefix = isPreview ? 'prev_fld_' : 'pub_fld_';
    var grpPrefix = isPreview ? 'prev_grp_' : 'grp_';
    var disabledAttr = isPreview ? ' disabled' : '';
    var html = '';

    for (var i = 0; i < list.length; i++) {
      var col = list[i];
      var reqHtml = col.wajib ? '<span class="req-star">*</span>' : '';
      var inputId = prefix + escHtml(col.id);
      html += '<div class="field-group" data-field-id="' + escHtml(col.id) + '" data-field-type="' + escHtml(col.tipe) + '">';
      html += '<label class="field-label" for="' + inputId + '">' + escHtml(col.label) + reqHtml + '</label>';

      if (col.tipe === 'textarea') {
        html += '<textarea class="input-control" id="' + inputId + '" placeholder="' + escHtml(col.placeholder || '') + '"' + (col.wajib && !isPreview ? ' required' : '') + disabledAttr + '></textarea>';
      } else if (col.tipe === 'select') {
        html += '<select class="input-control" id="' + inputId + '"' + (col.wajib && !isPreview ? ' required' : '') + disabledAttr + '>';
        html += '<option value="">-- Pilih salah satu --</option>';
        for (var s = 0; s < (col.opsi || []).length; s++) {
          html += '<option value="' + escHtml(col.opsi[s]) + '">' + escHtml(col.opsi[s]) + '</option>';
        }
        html += '</select>';
      } else if (col.tipe === 'radio' || col.tipe === 'checkbox') {
        html += '<div class="choice-list">';
        for (var o = 0; o < (col.opsi || []).length; o++) {
          var optText = col.opsi[o];
          html += '<label class="choice-item">' +
            '<input type="' + escHtml(col.tipe) + '" name="' + grpPrefix + escHtml(col.id) + '" value="' + escHtml(optText) + '"' + disabledAttr + '>' +
            '<span>' + escHtml(optText) + '</span>' +
          '</label>';
        }
        html += '</div>';
      } else if (col.tipe === 'signature') {
        if (isPreview) {
          html += '<div class="sig-box">' +
            '<div style="height:110px; display:flex; align-items:center; justify-content:center; color:var(--text-light); font-size:13px; background:#FFFFFF; border-radius:6px;">Area Tanda Tangan Digital</div>' +
            '<div class="sig-footer"><span>Silakan tanda tangan di kotak putih di atas</span></div>' +
          '</div>';
        } else {
          html += '<div class="sig-box">' +
            '<canvas class="sig-canvas" id="sig_' + escHtml(col.id) + '"></canvas>' +
            '<div class="sig-footer">' +
              '<span>Silakan tanda tangan di kotak putih di atas</span>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-clear-sig="' + escHtml(col.id) + '">Ulangi</button>' +
            '</div>' +
          '</div>';
        }
      } else if (col.tipe === 'pdf') {
        html += '<div class="pdf-upload-box">' +
          '<div style="min-width:0; flex:1;">' +
            '<div' + (isPreview ? '' : ' id="pdf_name_' + escHtml(col.id) + '"') + ' style="font-size:13px; color:var(--text-muted);">Belum ada file PDF dipilih (Maks. 1 MB — dikompresi otomatis jika lebih).</div>' +
          '</div>' +
          '<div style="display:flex; gap:6px; align-items:center;">' +
            (isPreview
              ? '<button type="button" class="btn btn-secondary btn-sm" disabled>Pilih File PDF</button>'
              : '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">' +
                  'Pilih File PDF' +
                  '<input type="file" accept="application/pdf,.pdf" data-pdf-field="' + escHtml(col.id) + '" style="display:none;">' +
                '</label>' +
                '<button type="button" class="btn btn-ghost btn-sm hidden" id="pdf_clear_' + escHtml(col.id) + '" data-clear-pdf="' + escHtml(col.id) + '">Hapus</button>'
            ) +
          '</div>' +
        '</div>';
      } else if (col.tipe === 'image') {
        html += '<div class="pdf-upload-box">' +
          '<div style="min-width:0; flex:1;">' +
            '<div' + (isPreview ? '' : ' id="img_name_' + escHtml(col.id) + '"') + ' style="font-size:13px; color:var(--text-muted);">Belum ada gambar/foto dipilih (Maks. 300 KB — dikompresi otomatis jika lebih).</div>' +
            (isPreview ? '' : '<img id="img_preview_' + escHtml(col.id) + '" class="img-upload-preview hidden" src="" alt="Pratinjau Gambar">') +
          '</div>' +
          '<div style="display:flex; gap:6px; align-items:center;">' +
            (isPreview
              ? '<button type="button" class="btn btn-secondary btn-sm" disabled>Pilih Gambar / Foto</button>'
              : '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">' +
                  'Pilih Gambar / Foto' +
                  '<input type="file" accept="image/jpeg,image/png,image/webp" data-img-field="' + escHtml(col.id) + '" style="display:none;">' +
                '</label>' +
                '<button type="button" class="btn btn-ghost btn-sm hidden" id="img_clear_' + escHtml(col.id) + '" data-clear-img="' + escHtml(col.id) + '">Hapus</button>'
            ) +
          '</div>' +
        '</div>';
      } else {
        var htmlType = 'text';
        if (col.tipe === 'number' || col.tipe === 'date' || col.tipe === 'email' || col.tipe === 'tel') {
          htmlType = col.tipe;
        }
        html += '<input type="' + htmlType + '" class="input-control" id="' + inputId + '" placeholder="' + escHtml(col.placeholder || '') + '"' + (col.wajib && !isPreview ? ' required' : '') + disabledAttr + '>';
      }

      html += '</div>';
    }

    return html;
  }

  function initSignaturePad(canvasId, fieldId) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    function sizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      var width = rect.width > 0 ? rect.width : 420;
      var height = 165;
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }

    sizeCanvas();

    var padState = {
      canvas: canvas,
      ctx: ctx,
      drawing: false,
      hasDrawn: false,
      clear: function () {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        padState.hasDrawn = false;
      },
      exportDataUrl: function () {
        if (!padState.hasDrawn) return '';
        // Ekspor skala ringkas agar aman jauh di bawah batas 50.000 karakter Google Sheets
        var temp = document.createElement('canvas');
        temp.width = 380;
        temp.height = 150;
        var tCtx = temp.getContext('2d');
        tCtx.fillStyle = '#FFFFFF';
        tCtx.fillRect(0, 0, temp.width, temp.height);
        tCtx.drawImage(canvas, 0, 0, temp.width, temp.height);
        return temp.toDataURL('image/png');
      }
    };

    function getPos(e) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / (rect.width || canvas.width)),
        y: (e.clientY - rect.top) * (canvas.height / (rect.height || canvas.height))
      };
    }

    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      padState.drawing = true;
      var pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!padState.drawing) return;
      e.preventDefault();
      var pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      padState.hasDrawn = true;
    });

    function stopDraw() {
      padState.drawing = false;
    }
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);

    state.signaturePads[fieldId] = padState;
  }

  function handlePublicFormSubmit(event) {
    event.preventDefault();
    var form = state.selectedPublicForm;
    if (!form) return;

    if (state.compressingCount > 0) {
      showToast('Proses kompresi file masih berjalan. Mohon tunggu sebentar.', 'error');
      return;
    }

    var fields = form.kolom || [];
    var answers = {};

    for (var i = 0; i < fields.length; i++) {
      var col = fields[i];
      var val = '';

      if (col.tipe === 'radio') {
        var checkedRadio = document.querySelector('input[name="grp_' + col.id + '"]:checked');
        val = checkedRadio ? checkedRadio.value : '';
      } else if (col.tipe === 'checkbox') {
        var checkedBoxes = document.querySelectorAll('input[name="grp_' + col.id + '"]:checked');
        var arr = [];
        for (var c = 0; c < checkedBoxes.length; c++) {
          arr.push(checkedBoxes[c].value);
        }
        val = arr;
      } else if (col.tipe === 'signature') {
        var pad = state.signaturePads[col.id];
        val = pad ? pad.exportDataUrl() : '';
      } else if (col.tipe === 'pdf') {
        val = state.pdfFiles[col.id] || '';
      } else if (col.tipe === 'image') {
        val = state.imageFiles[col.id] || '';
      } else {
        var inputEl = document.getElementById('pub_fld_' + col.id);
        val = inputEl ? String(inputEl.value || '').trim() : '';
      }

      var emptyCheck = (col.tipe === 'pdf' || col.tipe === 'image')
        ? !(val && val.dataUrl)
        : (Array.isArray(val) ? (val.length === 0) : !String(val).trim());
      if (col.wajib && emptyCheck) {
        showToast('Kolom "' + col.label + '" wajib diisi.', 'error');
        var targetInput = document.getElementById('pub_fld_' + col.id);
        if (targetInput) targetInput.focus();
        return;
      }

      if (!emptyCheck && col.tipe === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val))) {
        showToast('Format email pada "' + col.label + '" kurang tepat.', 'error');
        return;
      }

      answers[col.id] = val;
    }

    var btn = document.getElementById('btnSubmitPublicForm');
    setButtonBusy(btn, true, 'Mengirim...');

    function finalizeSubmit() {
      callGas(
        'submitFormResponse',
        { formId: form.formId, answers: answers },
        function (res) {
          setButtonBusy(btn, false);
          state.lastSubmittedFormId = form.formId;
          appCache.adminDashboard = null;
          appCache.responsesByKey = {};

          document.getElementById('publicFormPane').classList.add('hidden');
          document.getElementById('publicSuccessPane').classList.remove('hidden');
          document.getElementById('successSubtitle').textContent = 'Terima kasih, jawaban Anda untuk "' + res.judulForm + '" telah tersimpan di database.';
          document.getElementById('successSubmisiId').textContent = res.submisiId;
          document.getElementById('successWaktuIsi').textContent = res.waktuIsi;
          showToast('Formulir berhasil dikirim!', 'success');
        },
        function (err) {
          setButtonBusy(btn, false);
          showToast(err.message, 'error');
        }
      );
    }

    // Jika di Vercel/Supabase dan ada file PDF atau Gambar, unggah biner langsung ke Supabase Storage via Signed URL
    if (!hasGasBackend()) {
      var mediaQueue = [];
      for (var pf = 0; pf < fields.length; pf++) {
        var pCol = fields[pf];
        if ((pCol.tipe === 'pdf' || pCol.tipe === 'image') && answers[pCol.id] && answers[pCol.id].rawFile) {
          mediaQueue.push({ colId: pCol.id, tipe: pCol.tipe, fileObj: answers[pCol.id] });
        }
      }
      if (mediaQueue.length > 0) {
        var uploadIdx = 0;
        function uploadNextMedia() {
          if (uploadIdx >= mediaQueue.length) {
            finalizeSubmit();
            return;
          }
          var curItem = mediaQueue[uploadIdx];
          var fObj = curItem.fileObj;
          var signAction = curItem.tipe === 'image' ? 'createImageUploadUrl' : 'createPdfUploadUrl';
          var mimeType = curItem.tipe === 'image' ? (fObj.rawFile.type || 'image/jpeg') : 'application/pdf';
          callGas(
            signAction,
            { formId: form.formId, fileName: fObj.fileName, fileSize: fObj.rawFile.size },
            function (signRes) {
              fetch(signRes.signedUploadUrl, {
                method: 'PUT',
                headers: { 'Content-Type': mimeType },
                body: fObj.rawFile
              })
                .then(function (upResp) {
                  if (!upResp.ok) {
                    throw new Error('Gagal mengunggah file ke Supabase Storage (HTTP ' + upResp.status + ').');
                  }
                  answers[curItem.colId] = { url: signRes.publicFileUrl, fileName: signRes.fileName };
                  uploadIdx++;
                  uploadNextMedia();
                })
                .catch(function (upErr) {
                  setButtonBusy(btn, false);
                  showToast((upErr && upErr.message) ? upErr.message : 'Upload file gagal.', 'error');
                });
            },
            function (signErr) {
              setButtonBusy(btn, false);
              showToast(signErr.message, 'error');
            }
          );
        }
        uploadNextMedia();
        return;
      }
    }

    finalizeSubmit();
  }

  /* ======================================================================
   * ADMIN AUTH (PIN MODAL)
   * ====================================================================== */

  function enterAdminFlow() {
    if (!hasBackendAvailable()) {
      showToast('Panel Admin membutuhkan koneksi backend Google Apps Script aktif.', 'error');
      return;
    }
    if (state.adminToken) {
      setGlobalDataLoading(true, 'Memeriksa sesi pengguna...');
      callGas(
        'checkAdminAuthStatus',
        state.adminToken,
        function (res) {
          setGlobalDataLoading(false);
          state.isPinConfigured = Boolean(res.isPinConfigured);
          state.isUsernameConfigured = Boolean(res.isUsernameConfigured);
          if (res.username) state.adminUsername = res.username;
          if (res.displayName || res.username) state.adminDisplayName = res.displayName || res.username;
          if (res.role) state.adminRole = res.role;
          if (res.isAuthenticated) {
            applyRoleUiRestrictions();
            startAdminSessionWatch();
            switchView('admin');
            if (INITIAL_ADMIN_TAB && ['forms', 'responses', 'activity', 'settings'].indexOf(INITIAL_ADMIN_TAB) !== -1) {
              var bootTab = INITIAL_ADMIN_TAB;
              INITIAL_ADMIN_TAB = '';
              switchAdminTab(bootTab);
            }
            loadAdminDashboard(false);
          } else {
            stopAdminSessionWatch();
            state.adminToken = '';
            state.adminDisplayName = '';
            clearAdminTokenStorage();
            openAuthModal();
          }
        },
        function () {
          setGlobalDataLoading(false);
          openAuthModal();
        }
      );
    } else {
      openAuthModal();
    }
  }

  var gsiScriptLoading = false;
  var gsiInitializedClientId = '';

  function handleGoogleCredentialResponse(response) {
    var idToken = response && response.credential ? String(response.credential) : '';
    if (!idToken) {
      showToast('Respon login Google tidak lengkap. Silakan coba lagi.', 'error');
      return;
    }
    var noticeEl = document.getElementById('googleLoginNotice');
    if (noticeEl) {
      noticeEl.textContent = 'Memverifikasi akun Google Anda...';
      noticeEl.classList.remove('hidden');
    }
    setGlobalDataLoading(true, 'Memverifikasi akun Google...');
    callGas(
      'loginWithGoogleToken',
      { idToken: idToken },
      function (res) {
        setGlobalDataLoading(false);
        if (noticeEl) noticeEl.classList.add('hidden');
        state.adminUsername = res.username || res.email || 'Admin';
        state.adminDisplayName = res.displayName || res.nama || res.username || res.email || 'Admin';
        state.adminRole = res.role || 'Admin';
        state.adminToken = res.token;
        saveAdminTokenStorage(res.token);
        applyRoleUiRestrictions();
        startAdminSessionWatch();
        switchView('admin');
        if (INITIAL_ADMIN_TAB && ['forms', 'responses', 'activity', 'settings'].indexOf(INITIAL_ADMIN_TAB) !== -1) {
          var gBootTab = INITIAL_ADMIN_TAB;
          INITIAL_ADMIN_TAB = '';
          switchAdminTab(gBootTab);
        }
        loadAdminDashboard(true);
        showToast('Berhasil masuk dengan Google (' + (res.email || state.adminUsername) + ')!', 'success');
      },
      function (err) {
        setGlobalDataLoading(false);
        if (noticeEl) {
          noticeEl.textContent = (err && err.message) ? err.message : 'Verifikasi Google gagal.';
          noticeEl.classList.remove('hidden');
        }
        showToast((err && err.message) ? err.message : 'Login Google ditolak.', 'error');
      }
    );
  }

  function renderGoogleButtonWithSdk(clientId) {
    var wrap = document.getElementById('gSiButtonWrap');
    var fallbackBtn = document.getElementById('btnGoogleLoginFallback');
    var noticeEl = document.getElementById('googleLoginNotice');
    if (!wrap || !window.google || !window.google.accounts || !window.google.accounts.id) return;

    try {
      if (gsiInitializedClientId !== clientId) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: handleGoogleCredentialResponse
        });
        gsiInitializedClientId = clientId;
      }
      wrap.innerHTML = '';
      var parentW = (wrap.parentElement && wrap.parentElement.clientWidth) ? wrap.parentElement.clientWidth : 360;
      var targetW = Math.min(390, Math.max(260, parentW));
      window.google.accounts.id.renderButton(wrap, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        width: targetW,
        locale: 'id'
      });
      wrap.classList.remove('hidden');
      if (fallbackBtn) fallbackBtn.classList.add('hidden');
      if (noticeEl) noticeEl.classList.add('hidden');
    } catch (err) {
      if (fallbackBtn) fallbackBtn.classList.remove('hidden');
    }
  }

  function renderGoogleLoginWidget() {
    var section = document.getElementById('googleLoginSection');
    var wrap = document.getElementById('gSiButtonWrap');
    var fallbackBtn = document.getElementById('btnGoogleLoginFallback');
    var noticeEl = document.getElementById('googleLoginNotice');
    if (!section) return;

    if (!state.isPinConfigured) {
      section.classList.add('hidden');
      return;
    }
    section.classList.remove('hidden');

    var clientId = String((appCache.settings && appCache.settings.googleClientId) || '').trim();
    if (hasGasBackend()) {
      if (wrap) wrap.innerHTML = '';
      if (fallbackBtn) fallbackBtn.classList.remove('hidden');
      if (noticeEl) {
        noticeEl.textContent = 'Login Google aktif penuh saat dibuka lewat domain formbanpdmntt.my.id atau portal-form-banpdm.vercel.app.';
        noticeEl.classList.remove('hidden');
      }
      return;
    }

    if (!clientId) {
      if (wrap) wrap.innerHTML = '';
      if (fallbackBtn) fallbackBtn.classList.remove('hidden');
      if (noticeEl) {
        noticeEl.textContent = 'Atur Google OAuth Client ID di Pengaturan Admin untuk mengaktifkan login 1-klik Google.';
        noticeEl.classList.remove('hidden');
      }
      return;
    }

    if (noticeEl) noticeEl.classList.add('hidden');
    if (window.google && window.google.accounts && window.google.accounts.id) {
      renderGoogleButtonWithSdk(clientId);
      return;
    }

    if (fallbackBtn) fallbackBtn.classList.remove('hidden');
    if (!gsiScriptLoading) {
      gsiScriptLoading = true;
      var script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = function () {
        gsiScriptLoading = false;
        var latestCid = String((appCache.settings && appCache.settings.googleClientId) || '').trim();
        if (latestCid) renderGoogleButtonWithSdk(latestCid);
      };
      script.onerror = function () {
        gsiScriptLoading = false;
        if (noticeEl) {
          noticeEl.textContent = 'Gagal memuat layanan Google Sign-In. Periksa koneksi internet Anda.';
          noticeEl.classList.remove('hidden');
        }
      };
      document.head.appendChild(script);
    }
  }

  function openAuthModal() {
    document.getElementById('authUsernameInput').value = '';
    var pinEl = document.getElementById('authPinInput');
    pinEl.value = '';
    pinEl.type = 'password';
    document.getElementById('authPinConfirmInput').value = '';

    if (!state.isPinConfigured) {
      document.getElementById('authModalTitle').textContent = 'Buat Akun Admin Pertama Kali';
      document.getElementById('authModalDesc').textContent = 'Buat Username dan PIN baru (PIN minimal 4 karakter) untuk mengamankan halaman Admin.';
      document.getElementById('authPinConfirmGroup').classList.remove('hidden');
      document.getElementById('btnAuthSubmit').textContent = 'Simpan & Masuk';
    } else if (!state.isUsernameConfigured) {
      document.getElementById('authModalTitle').textContent = 'Lengkapi Username Admin';
      document.getElementById('authModalDesc').textContent = 'Buat Username baru dan masukkan PIN Admin Anda saat ini untuk mengaktifkan login Username + PIN.';
      document.getElementById('authPinConfirmGroup').classList.add('hidden');
      document.getElementById('btnAuthSubmit').textContent = 'Simpan & Masuk';
    } else {
      document.getElementById('authModalTitle').textContent = 'Masuk Panel Admin';
      document.getElementById('authModalDesc').textContent = 'Masukkan Username dan PIN Admin untuk mengelola formulir dan melihat rekap data.';
      document.getElementById('authPinConfirmGroup').classList.add('hidden');
      document.getElementById('btnAuthSubmit').textContent = 'Masuk';
    }
    switchView('adminLogin');
    renderGoogleLoginWidget();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(function () {
      document.getElementById('authUsernameInput').focus();
    }, 120);
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    var username = String(document.getElementById('authUsernameInput').value || '').trim();
    var pin = String(document.getElementById('authPinInput').value || '').trim();
    var btn = document.getElementById('btnAuthSubmit');

    if (username.length < 3 || /\s/.test(username)) {
      showToast('Username minimal 3 karakter dan tanpa spasi.', 'error');
      return;
    }

    if (!state.isPinConfigured || !state.isUsernameConfigured) {
      if (!state.isPinConfigured) {
        var confirmPin = String(document.getElementById('authPinConfirmInput').value || '').trim();
        if (pin.length < 4) {
          showToast('PIN minimal 4 karakter.', 'error');
          return;
        }
        if (pin !== confirmPin) {
          showToast('Konfirmasi PIN tidak cocok.', 'error');
          return;
        }
      } else if (!pin) {
        showToast('Masukkan PIN Admin saat ini untuk verifikasi.', 'error');
        return;
      }

      setButtonBusy(btn, true, 'Menyimpan...');
      setGlobalDataLoading(true, 'Menyiapkan akun Admin...');
      callGas(
        'setupInitialAdminPin',
        { username: username, pin: pin },
        function (res) {
          setGlobalDataLoading(false);
          setButtonBusy(btn, false, null, 'Simpan & Masuk');
          state.isPinConfigured = true;
          state.isUsernameConfigured = true;
          state.adminUsername = res.username || username;
          state.adminDisplayName = res.displayName || res.username || username;
          state.adminRole = res.role || 'Admin';
          state.adminToken = res.token;
          saveAdminTokenStorage(res.token);
          applyRoleUiRestrictions();
          startAdminSessionWatch();
          switchView('admin');
          loadAdminDashboard(true);
          showToast('Akun Admin berhasil disiapkan!', 'success');
        },
        function (err) {
          setGlobalDataLoading(false);
          setButtonBusy(btn, false, null, 'Simpan & Masuk');
          showToast(err.message, 'error');
        }
      );
      return;
    }

    if (!pin) {
      showToast('Silakan masukkan PIN Admin.', 'error');
      return;
    }

    setButtonBusy(btn, true, 'Memeriksa...');
    setGlobalDataLoading(true, 'Memverifikasi akun...');
    callGas(
      'loginAdmin',
      { username: username, pin: pin },
      function (res) {
        setGlobalDataLoading(false);
        setButtonBusy(btn, false, null, 'Masuk');
        state.adminUsername = res.username || username;
        state.adminDisplayName = res.displayName || res.namaLengkap || res.username || username;
        state.adminRole = res.role || 'Admin';
        state.adminToken = res.token;
        saveAdminTokenStorage(res.token);
        applyRoleUiRestrictions();
        startAdminSessionWatch();
        switchView('admin');
        if (INITIAL_ADMIN_TAB && ['forms', 'responses', 'activity', 'settings'].indexOf(INITIAL_ADMIN_TAB) !== -1) {
          var pBootTab = INITIAL_ADMIN_TAB;
          INITIAL_ADMIN_TAB = '';
          switchAdminTab(pBootTab);
        }
        loadAdminDashboard(true);
        showToast('Selamat datang, ' + state.adminDisplayName + '!', 'success');
      },
      function (err) {
        setGlobalDataLoading(false);
        setButtonBusy(btn, false, null, 'Masuk');
        showToast(err.message, 'error');
      }
    );
  }

  /* ======================================================================
   * ADMIN DASHBOARD & CLIENT-SIDE CACHE
   * ====================================================================== */

  function getTimeGreetingId() {
    var hour = new Date().getHours();
    if (hour >= 4 && hour < 11) return 'Selamat Pagi';
    if (hour >= 11 && hour < 15) return 'Selamat Siang';
    if (hour >= 15 && hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  }

  function renderAdminWelcomeCard() {
    var cardEl = document.getElementById('adminWelcomeCard');
    var avatarEl = document.getElementById('welcomeAvatarBadge');
    var eyebrowEl = document.getElementById('welcomeGreetingTime');
    var titleEl = document.getElementById('welcomeGreetingTitle');
    var subEl = document.getElementById('welcomeGreetingSubtitle');
    var pillEl = document.getElementById('welcomeRolePill');
    if (!cardEl || !titleEl) return;

    var isAdmin = (state.adminRole || 'Admin') === 'Admin';
    var rawName = String(state.adminDisplayName || state.adminUsername || '').trim();
    var rolePrefix = isAdmin ? 'Admin' : 'User';
    var greetingHeading = (!rawName || rawName.toLowerCase() === rolePrefix.toLowerCase())
      ? ('Selamat Datang, ' + rolePrefix)
      : ('Selamat Datang, ' + rolePrefix + ' ' + rawName);
    var initialChar = (rawName || rolePrefix).charAt(0).toUpperCase();

    if (avatarEl) avatarEl.textContent = initialChar;
    if (eyebrowEl) eyebrowEl.textContent = getTimeGreetingId() + ' • Portal BAN PDM Provinsi NTT';
    titleEl.textContent = greetingHeading;
    if (subEl) {
      subEl.textContent = isAdmin
        ? 'Anda masuk sebagai Admin. Anda dapat mengelola formulir, rekap data, pengguna, riwayat aktivitas, dan pengaturan sistem.'
        : 'Anda masuk sebagai User (Operator). Anda dapat mengelola formulir, memantau rekap peserta, dan mencetak daftar hadir.';
    }
    if (pillEl) {
      pillEl.textContent = isAdmin ? 'Admin' : 'User (Operator)';
      pillEl.classList.toggle('role-user', !isAdmin);
    }
    cardEl.classList.remove('hidden');
  }

  function applyRoleUiRestrictions() {
    var isAdmin = (state.adminRole || 'Admin') === 'Admin';
    var roleBadge = document.getElementById('adminRoleBadge');
    if (roleBadge) {
      roleBadge.textContent = 'Peran: ' + (isAdmin ? 'Admin' : 'User (Operator)');
      roleBadge.style.color = isAdmin ? '#1E3A8A' : '#0F766E';
      roleBadge.style.borderColor = isAdmin ? '#BFDBFE' : '#99F6E4';
    }
    renderAdminWelcomeCard();
    var actBtn = document.getElementById('adminTabBtnActivity');
    var setBtn = document.getElementById('adminTabBtnSettings');
    if (actBtn) actBtn.classList.toggle('hidden', !isAdmin);
    if (setBtn) setBtn.classList.toggle('hidden', !isAdmin);
    if (!isAdmin && (state.adminTab === 'activity' || state.adminTab === 'settings')) {
      switchAdminTab('forms');
    }
  }

  function switchAdminTab(tabName) {
    var isAdmin = (state.adminRole || 'Admin') === 'Admin';
    if (!isAdmin && (tabName === 'activity' || tabName === 'settings')) {
      showToast('Menu ini hanya dapat diakses oleh Admin.', 'error');
      tabName = 'forms';
    }
    state.adminTab = tabName;
    var tabBtns = document.querySelectorAll('[data-admin-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      var isMatch = tabBtns[i].getAttribute('data-admin-tab') === tabName;
      if (isMatch) tabBtns[i].classList.add('active');
      else tabBtns[i].classList.remove('active');
    }

    document.getElementById('adminTabForms').classList.toggle('hidden', tabName !== 'forms');
    document.getElementById('adminTabResponses').classList.toggle('hidden', tabName !== 'responses');
    document.getElementById('adminTabActivity').classList.toggle('hidden', tabName !== 'activity' || !isAdmin);
    document.getElementById('adminTabSettings').classList.toggle('hidden', tabName !== 'settings' || !isAdmin);

    if (tabName === 'settings' && isAdmin) {
      populateSettingsForm();
      renderUsersTable(state.usersList || []);
    } else if (tabName === 'activity' && isAdmin) {
      loadActivityLogs(false);
    } else if (tabName === 'responses' && state.rekapQuery.formId) {
      loadRekapResponses(false);
    }
  }

  function loadAdminDashboard(forceRefresh) {
    if (!forceRefresh && appCache.adminDashboard) {
      renderAdminDashboard(appCache.adminDashboard);
      return;
    }

    setGlobalDataLoading(true, 'Memuat data dashboard...');
    callGas(
      'getAdminDashboardData',
      {
        token: state.adminToken,
        search: state.formQuery.search,
        statusFilter: state.formQuery.statusFilter,
        limit: state.formQuery.limit,
        offset: state.formQuery.offset
      },
      function (res) {
        setGlobalDataLoading(false);
        if (res.serverNowMs) {
          state.serverOffsetMs = Number(res.serverNowMs) - Date.now();
        }
        if (res.webAppUrl) {
          SERVER_WEBAPP_URL = res.webAppUrl;
          updateMenuLinkHrefs();
        }
        if (res.settings) {
          appCache.settings = res.settings;
          applySettingsToUi();
        }
        if (res.adminUsername) {
          state.adminUsername = res.adminUsername;
        }
        if (res.adminDisplayName || res.adminUsername) {
          state.adminDisplayName = res.adminDisplayName || state.adminDisplayName || res.adminUsername;
        }
        if (res.role) {
          state.adminRole = res.role;
        }
        if (res.hasOwnProperty('adminGoogleEmails')) {
          state.adminGoogleEmails = res.adminGoogleEmails || '';
        }
        if (res.hasOwnProperty('users')) {
          state.usersList = res.users || [];
        }
        applyRoleUiRestrictions();
        appCache.adminDashboard = res;
        renderAdminDashboard(res);
      },
      function (err) {
        setGlobalDataLoading(false);
        handleAdminError(err);
      }
    );
  }

  var ADMIN_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

  function updateAdminSessionBadge(remainingMs) {
    var badge = document.getElementById('adminSessionTimerBadge');
    if (!badge) return;
    var totalSec = Math.max(0, Math.ceil(remainingMs / 1000));
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    badge.textContent = 'Sesi: ' + pad2(mins) + ':' + pad2(secs);
    if (totalSec <= 60) {
      badge.style.color = '#B91C1C';
      badge.style.borderColor = '#FCA5A5';
      badge.style.background = '#FEF2F2';
    } else {
      badge.style.color = '#7C2D12';
      badge.style.borderColor = '#E5CBA1';
      badge.style.background = 'rgba(255,253,247,0.94)';
    }
  }

  function stopAdminSessionWatch() {
    if (state.adminSessionIntervalId) {
      clearInterval(state.adminSessionIntervalId);
      state.adminSessionIntervalId = null;
    }
  }

  function performAdminLogout(message, toLoginView) {
    stopAdminSessionWatch();
    var oldTok = state.adminToken;
    state.adminToken = '';
    state.adminUsername = '';
    state.adminDisplayName = '';
    state.adminRole = 'Admin';
    clearAdminTokenStorage();
    appCache.adminDashboard = null;
    appCache.responsesByKey = {};
    if (hasBackendAvailable() && oldTok) {
      callGas('logoutAdmin', { token: oldTok, reason: toLoginView ? 'idle' : 'manual' });
    }
    if (toLoginView) {
      openAuthModal();
    } else {
      renderPublicList();
      switchView('public');
    }
    if (message) {
      showToast(message, toLoginView ? 'error' : 'success');
    }
  }

  function startAdminSessionWatch() {
    stopAdminSessionWatch();
    if (!state.adminToken) return;
    var now = Date.now();
    state.adminLastActivityMs = now;
    state.adminLastPingMs = now;
    updateAdminSessionBadge(ADMIN_IDLE_TIMEOUT_MS);

    state.adminSessionIntervalId = setInterval(function () {
      if (!state.adminToken) {
        stopAdminSessionWatch();
        return;
      }
      var cur = Date.now();
      var idleMs = cur - state.adminLastActivityMs;
      var remainingMs = Math.max(0, ADMIN_IDLE_TIMEOUT_MS - idleMs);
      updateAdminSessionBadge(remainingMs);

      if (remainingMs <= 0) {
        performAdminLogout('Sesi Admin berakhir otomatis setelah 5 menit tanpa aktivitas.', true);
        return;
      }

      // Perpanjang token server maksimal 1x per 60 detik hanya jika Admin aktif dalam 55 detik terakhir
      if (idleMs < 55000 && (cur - state.adminLastPingMs) >= 60000 && hasBackendAvailable()) {
        state.adminLastPingMs = cur;
        callGas('pingAdminSession', { token: state.adminToken }, function () {}, function (err) {
          var msg = (err && err.message) ? err.message.toLowerCase() : '';
          if (msg.indexOf('sesi admin') !== -1) {
            performAdminLogout('Sesi Admin telah berakhir. Silakan login kembali.', true);
          }
        });
      }
    }, 1000);
  }

  function recordAdminActivity() {
    if (!state.adminToken) return;
    var now = Date.now();
    if ((now - state.adminLastActivityMs) > 900) {
      state.adminLastActivityMs = now;
    }
  }

  function handleAdminError(err) {
    var msg = (err && err.message) ? err.message : 'Terjadi kesalahan.';
    showToast(msg, 'error');
    if (msg.toLowerCase().indexOf('sesi admin') !== -1) {
      stopAdminSessionWatch();
      state.adminToken = '';
      clearAdminTokenStorage();
      openAuthModal();
    }
  }

  function animateMetricNumber(el, targetVal) {
    if (!el) return;
    var endVal = Number(targetVal) || 0;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = endVal;
      return;
    }
    var startTs = null;
    var duration = 450;
    function step(ts) {
      if (!startTs) startTs = ts;
      var progress = Math.min(1, (ts - startTs) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * endVal);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderAdminDashboard(data) {
    var m = data.metrics || { totalForms: 0, activeForms: 0, totalSubmissions: 0 };
    animateMetricNumber(document.getElementById('metricTotalForms'), m.totalForms);
    animateMetricNumber(document.getElementById('metricActiveForms'), m.activeForms);
    animateMetricNumber(document.getElementById('metricTotalSubmisi'), m.totalSubmissions);

    renderDashboardAnalytics(data.analytics || {}, m.totalSubmissions);

    // Populate Rekap selector
    var rekapSel = document.getElementById('rekapFormSelect');
    var prevSelected = state.rekapQuery.formId || rekapSel.value;
    var summaryList = data.allFormsSummary || [];
    var optHtml = '<option value="">-- Pilih Formulir --</option>';
    for (var s = 0; s < summaryList.length; s++) {
      var sf = summaryList[s];
      optHtml += '<option value="' + escHtml(sf.formId) + '">' + escHtml(sf.judul) + ' (' + sf.totalRespon + ')</option>';
    }
    rekapSel.innerHTML = optHtml;
    if (prevSelected) {
      rekapSel.value = prevSelected;
    }

    // Render Forms Table
    var tbody = document.getElementById('adminFormsTbody');
    var forms = data.forms || [];
    if (!forms.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--text-muted);">Belum ada formulir yang sesuai filter.</td></tr>';
    } else {
      var isAdminRole = (state.adminRole || 'Admin') === 'Admin';
      var rowsHtml = '';
      for (var i = 0; i < forms.length; i++) {
        var f = forms[i];
        var badgeClass = (f.status === 'Aktif') ? 'badge-success' : 'badge-muted';
        var toggleLabel = (f.status === 'Aktif') ? 'Nonaktifkan' : 'Aktifkan';
        var timerInfoHtml = f.batasWaktu
          ? '<div style="font-size:11.5px; color:#9A3412; margin-top:2px;">Timer: ' + escHtml(formatReadableDeadline(f.batasWaktu)) + '</div>'
          : '';
        var deleteFormBtnHtml = isAdminRole
          ? '<button type="button" class="btn btn-danger btn-sm" data-form-action="delete" data-id="' + escHtml(f.formId) + '">Hapus</button>'
          : '';
        rowsHtml += '<tr>' +
          '<td><div style="font-weight:700; color:var(--text-main);">' + escHtml(f.judul) + '</div><div style="font-size:12px; color:var(--text-light);">' + escHtml(f.formId) + ' &bull; Tab: ' + escHtml(f.namaSheetRespon) + '</div>' + timerInfoHtml + '</td>' +
          '<td data-label="Kategori"><span class="badge badge-navy">' + escHtml(f.kategori) + '</span></td>' +
          '<td data-label="Kolom">' + (f.kolom ? f.kolom.length : 0) + ' kolom</td>' +
          '<td data-label="Respon"><strong>' + (f.totalRespon || 0) + '</strong> data</td>' +
          '<td data-label="Status"><span class="badge ' + badgeClass + '">' + escHtml(f.status) + '</span></td>' +
          '<td class="cell-actions"><div style="display:flex; flex-wrap:wrap; gap:6px;">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-form-action="view" data-id="' + escHtml(f.formId) + '">View Formulir</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-form-action="share" data-id="' + escHtml(f.formId) + '">QR &amp; Link</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-form-action="edit" data-id="' + escHtml(f.formId) + '">Edit Kolom</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-form-action="rekap" data-id="' + escHtml(f.formId) + '">Rekap</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-form-action="toggle" data-id="' + escHtml(f.formId) + '">' + toggleLabel + '</button>' +
            deleteFormBtnHtml +
          '</div></td>' +
        '</tr>';
      }
      tbody.innerHTML = rowsHtml;
    }

    renderPaginationBar(
      'adminFormsPagination',
      data.filteredTotal,
      data.limit,
      data.offset,
      function (newOffset) {
        state.formQuery.offset = newOffset;
        loadAdminDashboard(true);
      }
    );
  }

  function renderDashboardAnalytics(analytics, totalSubmisi) {
    // 1. Grafik Batang & Tren 7 Hari Terakhir
    var daily = analytics.dailyTrend || [];
    var dailyWrap = document.getElementById('chartDailyTrendWrap');
    var weeklySum = 0;
    var maxVal = 1;
    for (var i = 0; i < daily.length; i++) {
      weeklySum += (daily[i].count || 0);
      if (daily[i].count > maxVal) maxVal = daily[i].count;
    }
    document.getElementById('chartWeeklyTotalBadge').textContent = weeklySum + ' respon';

    if (!daily.length) {
      dailyWrap.innerHTML = '<div class="empty-state" style="padding:24px;">Data tren harian belum tersedia.</div>';
    } else {
      var svgW = 460;
      var svgH = 195;
      var padL = 30;
      var padR = 14;
      var padT = 22;
      var padB = 34;
      var plotW = svgW - padL - padR;
      var plotH = svgH - padT - padB;
      var stepX = plotW / daily.length;
      var barW = Math.min(34, stepX * 0.56);

      var svgHtml = '<svg viewBox="0 0 ' + svgW + ' ' + svgH + '" width="100%" style="overflow:visible;">' +
        '<defs><linearGradient id="barNttGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#D98C2B"/><stop offset="100%" stop-color="#B44B1E"/>' +
        '</linearGradient></defs>';

      // Garis grid horizontal
      for (var g = 0; g <= 3; g++) {
        var gy = padT + (plotH * g / 3);
        svgHtml += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (svgW - padR) + '" y2="' + gy + '" stroke="#E8D7BC" stroke-dasharray="3,3" stroke-width="1"/>';
      }

      var linePts = [];
      for (var b = 0; b < daily.length; b++) {
        var item = daily[b];
        var barH = Math.round((item.count / maxVal) * plotH);
        var bx = padL + b * stepX + (stepX - barW) / 2;
        var by = padT + plotH - barH;
        var cx = bx + barW / 2;
        linePts.push(cx + ',' + by);

        svgHtml += '<rect class="chart-bar-rect" x="' + bx + '" y="' + by + '" width="' + barW + '" height="' + Math.max(2, barH) + '" rx="5" fill="url(#barNttGrad)" style="animation-delay:' + (b * 0.06) + 's;">' +
          '<title>' + escHtml(item.label + ': ' + item.count + ' pengisian') + '</title>' +
        '</rect>';
        svgHtml += '<text x="' + cx + '" y="' + Math.max(13, by - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#5C4438">' + item.count + '</text>';
        svgHtml += '<text x="' + cx + '" y="' + (svgH - 10) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#5C4438">' + escHtml(item.label) + '</text>';
      }

      if (linePts.length > 1) {
        svgHtml += '<polyline fill="none" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="' + linePts.join(' ') + '" opacity="0.85"/>';
      }
      svgHtml += '</svg>';
      dailyWrap.innerHTML = svgHtml;
    }

    // 2. Diagram Donat Proporsi Kategori
    var cats = analytics.categoryBreakdown || [];
    var donutWrap = document.getElementById('chartCategoryDonutWrap');
    var palette = ['#C45B28', '#D98C2B', '#0F766E', '#1E3A8A', '#9A3412', '#65A30D'];
    var catSum = 0;
    for (var c = 0; c < cats.length; c++) {
      catSum += (cats[c].count || 0);
    }

    if (!cats.length || catSum === 0) {
      donutWrap.innerHTML = '<div class="donut-layout">' +
        '<svg viewBox="0 0 140 140" width="136" height="136">' +
          '<circle cx="70" cy="70" r="50" fill="none" stroke="#EFE2CE" stroke-width="18"/>' +
          '<text x="70" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="#3E2723">0</text>' +
          '<text x="70" y="85" text-anchor="middle" font-size="10.5" fill="#8A6F60">Total Data</text>' +
        '</svg>' +
        '<div class="donut-legend"><div style="font-size:13px; color:var(--text-muted);">Belum ada data pengisian peserta untuk ditampilkan dalam diagram.</div></div>' +
      '</div>';
      return;
    }

    var r = 50;
    var circ = 2 * Math.PI * r;
    var accOffset = 0;
    var segSvg = '';
    var legendHtml = '';

    for (var k = 0; k < cats.length; k++) {
      var cat = cats[k];
      if (!cat.count) continue;
      var color = palette[k % palette.length];
      var ratio = cat.count / catSum;
      var dashLen = ratio * circ;
      var pct = Math.round(ratio * 100);

      segSvg += '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="18" ' +
        'stroke-dasharray="' + dashLen.toFixed(2) + ' ' + circ.toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-accOffset).toFixed(2) + '" transform="rotate(-90 70 70)">' +
        '<title>' + escHtml(cat.label + ': ' + cat.count + ' (' + pct + '%)') + '</title>' +
      '</circle>';
      accOffset += dashLen;

      legendHtml += '<div class="legend-row">' +
        '<div class="legend-left">' +
          '<span class="legend-dot" style="background:' + color + ';"></span>' +
          '<span style="font-weight:600; color:var(--text-main);">' + escHtml(cat.label) + '</span>' +
        '</div>' +
        '<span style="font-weight:700; color:var(--primary);">' + cat.count + ' (' + pct + '%)</span>' +
      '</div>';
    }

    donutWrap.innerHTML = '<div class="donut-layout">' +
      '<svg class="chart-donut-svg" viewBox="0 0 140 140" width="138" height="138">' +
        '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="#F3E7D3" stroke-width="18"/>' +
        segSvg +
        '<text x="70" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="#3E2723">' + totalSubmisi + '</text>' +
        '<text x="70" y="85" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8A6F60">Total Data</text>' +
      '</svg>' +
      '<div class="donut-legend">' + legendHtml + '</div>' +
    '</div>';
  }

  /* ======================================================================
   * FORM BUILDER (DYNAMIC COLUMNS)
   * ====================================================================== */

  function findAdminFormById(formId) {
    if (!appCache.adminDashboard || !appCache.adminDashboard.forms) return null;
    var list = appCache.adminDashboard.forms;
    for (var i = 0; i < list.length; i++) {
      if (list[i].formId === formId) return list[i];
    }
    return null;
  }

  function openFormBuilder(existingForm) {
    var timerCheck = document.getElementById('builderEnableTimer');
    var timerGroup = document.getElementById('builderTimerGroup');
    var timerInput = document.getElementById('builderBatasWaktu');

    if (existingForm) {
      document.getElementById('builderModalTitle').textContent = 'Edit Formulir: ' + existingForm.formId;
      document.getElementById('builderFormId').value = existingForm.formId;
      document.getElementById('builderJudul').value = existingForm.judul;
      document.getElementById('builderKategori').value = existingForm.kategori || 'Lainnya';
      document.getElementById('builderDeskripsi').value = existingForm.deskripsi || '';
      document.getElementById('builderStatus').value = existingForm.status || 'Aktif';
      if (existingForm.batasWaktu) {
        timerCheck.checked = true;
        timerGroup.classList.remove('hidden');
        timerInput.value = toLocalDatetimeInputValue(existingForm.batasWaktu);
      } else {
        timerCheck.checked = false;
        timerGroup.classList.add('hidden');
        timerInput.value = '';
      }
      state.builderFields = JSON.parse(JSON.stringify(existingForm.kolom || []));
    } else {
      document.getElementById('builderModalTitle').textContent = 'Buat Formulir Baru';
      document.getElementById('builderFormId').value = '';
      document.getElementById('builderJudul').value = '';
      document.getElementById('builderKategori').value = 'Daftar Hadir';
      document.getElementById('builderDeskripsi').value = '';
      document.getElementById('builderStatus').value = 'Aktif';
      timerCheck.checked = false;
      timerGroup.classList.add('hidden');
      timerInput.value = '';
      state.builderFields = [
        { id: '', label: 'Nama Lengkap', tipe: 'text', wajib: true, opsi: [], placeholder: 'Masukkan nama lengkap' },
        { id: '', label: 'Instansi / Unit Kerja', tipe: 'text', wajib: true, opsi: [], placeholder: 'Nama instansi / sekolah' }
      ];
    }
    renderBuilderFields();
    openModal('formBuilderModal');
  }

  function syncBuilderFieldsFromDom() {
    var cards = document.querySelectorAll('#builderFieldsList .builder-col-card');
    var updated = [];
    for (var i = 0; i < cards.length; i++) {
      var idx = Number(cards[i].getAttribute('data-idx'));
      var prev = state.builderFields[idx] || {};
      var labelEl = cards[i].querySelector('[data-bf="label"]');
      var tipeEl = cards[i].querySelector('[data-bf="tipe"]');
      var wajibEl = cards[i].querySelector('[data-bf="wajib"]');
      var phEl = cards[i].querySelector('[data-bf="placeholder"]');
      var opsiEl = cards[i].querySelector('[data-bf="opsi"]');

      var rawOpsi = opsiEl ? String(opsiEl.value || '').split(',') : [];
      var cleanOpsi = [];
      for (var o = 0; o < rawOpsi.length; o++) {
        var trimmed = rawOpsi[o].trim();
        if (trimmed) cleanOpsi.push(trimmed);
      }

      updated.push({
        id: prev.id || '',
        colIndex: prev.colIndex,
        label: labelEl ? labelEl.value : '',
        tipe: tipeEl ? tipeEl.value : 'text',
        wajib: wajibEl ? wajibEl.checked : false,
        placeholder: phEl ? phEl.value : '',
        opsi: cleanOpsi
      });
    }
    state.builderFields = updated;
  }

  function renderBuilderFields() {
    var wrap = document.getElementById('builderFieldsList');
    var fields = state.builderFields;
    if (!fields.length) {
      wrap.innerHTML = '<div class="empty-state" style="padding:20px;">Belum ada kolom. Klik "Tambah Kolom" di atas.</div>';
      return;
    }

    var types = ['text', 'textarea', 'number', 'date', 'email', 'tel', 'select', 'radio', 'checkbox', 'signature', 'pdf', 'image'];
    var html = '';

    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      var needsOpsi = (f.tipe === 'select' || f.tipe === 'radio' || f.tipe === 'checkbox');
      var typeOptsHtml = '';
      for (var t = 0; t < types.length; t++) {
        var tp = types[t];
        typeOptsHtml += '<option value="' + tp + '"' + (f.tipe === tp ? ' selected' : '') + '>' + escHtml(getFieldTypeLabel(tp)) + '</option>';
      }

      var specialHelpText = '';
      if (f.tipe === 'pdf') {
        specialHelpText = 'Peserta mengunggah dokumen PDF (maks. 1 MB, dikompresi otomatis di browser), tersimpan ke Supabase.';
      } else if (f.tipe === 'image') {
        specialHelpText = 'Peserta mengunggah gambar/foto JPG/PNG/WEBP (maks. 300 KB, dikompresi otomatis di browser), tersimpan ke Supabase.';
      } else {
        specialHelpText = 'Menampilkan area tanda tangan digital di layar peserta.';
      }

      html += '<div class="builder-col-card" data-idx="' + i + '">' +
        '<div class="builder-col-grid">' +
          '<div>' +
            '<label class="field-label" style="font-size:12px;">Judul Kolom #' + (i + 1) + '</label>' +
            '<input type="text" class="input-control" data-bf="label" value="' + escHtml(f.label) + '" placeholder="Misal: Nama Lengkap" required>' +
          '</div>' +
          '<div>' +
            '<label class="field-label" style="font-size:12px;">Tipe Jawaban</label>' +
            '<select class="input-control" data-bf="tipe">' + typeOptsHtml + '</select>' +
          '</div>' +
          '<div style="display:flex; gap:4px;">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-bf-action="up" data-idx="' + i + '" title="Geser Naik"' + (i === 0 ? ' disabled' : '') + '>&uarr;</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-bf-action="down" data-idx="' + i + '" title="Geser Turun"' + (i === fields.length - 1 ? ' disabled' : '') + '>&darr;</button>' +
            '<button type="button" class="btn btn-danger btn-sm" data-bf-action="remove" data-idx="' + i + '" title="Hapus Kolom">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:10px;">' +
          '<label style="display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600; cursor:pointer;">' +
            '<input type="checkbox" data-bf="wajib"' + (f.wajib ? ' checked' : '') + '> Wajib Diisi' +
          '</label>' +
          (needsOpsi
            ? '<input type="text" class="input-control" data-bf="opsi" value="' + escHtml((f.opsi || []).join(', ')) + '" placeholder="Pilihan dipisah koma (misal: Hadir, Izin, Sakit)" style="flex:1; min-width:200px; padding:7px 10px; font-size:13px;">'
            : (f.tipe !== 'signature' && f.tipe !== 'pdf' && f.tipe !== 'image'
                ? '<input type="text" class="input-control" data-bf="placeholder" value="' + escHtml(f.placeholder || '') + '" placeholder="Teks petunjuk pengisian (opsional)" style="flex:1; min-width:200px; padding:7px 10px; font-size:13px;">'
                : '<span style="font-size:12px; color:var(--text-muted);">' + specialHelpText + '</span>'
              )
          ) +
        '</div>' +
      '</div>';
    }

    wrap.innerHTML = html;
  }

  function handleSaveFormBuilder(event) {
    event.preventDefault();
    syncBuilderFieldsFromDom();

    var judul = String(document.getElementById('builderJudul').value || '').trim();
    if (!judul) {
      showToast('Judul formulir wajib diisi.', 'error');
      return;
    }
    if (!state.builderFields.length) {
      showToast('Minimal harus ada 1 kolom pertanyaan.', 'error');
      return;
    }
    for (var i = 0; i < state.builderFields.length; i++) {
      var bf = state.builderFields[i];
      if (!String(bf.label || '').trim()) {
        showToast('Judul Kolom #' + (i + 1) + ' tidak boleh kosong.', 'error');
        return;
      }
      if ((bf.tipe === 'select' || bf.tipe === 'radio' || bf.tipe === 'checkbox') && (!bf.opsi || !bf.opsi.length)) {
        showToast('Kolom "' + bf.label + '" butuh minimal 1 pilihan opsi (pisahkan dengan koma).', 'error');
        return;
      }
    }

    var useTimer = document.getElementById('builderEnableTimer').checked;
    var rawTimerVal = String(document.getElementById('builderBatasWaktu').value || '').trim();
    var batasWaktuIso = '';
    if (useTimer) {
      if (!rawTimerVal) {
        showToast('Pilih tanggal & jam batas waktu timer terlebih dahulu.', 'error');
        return;
      }
      batasWaktuIso = localDatetimeInputToOffsetIso(rawTimerVal);
      if (!batasWaktuIso) {
        showToast('Format batas waktu timer tidak valid.', 'error');
        return;
      }
    }

    var btn = document.getElementById('btnSaveFormBuilder');
    setButtonBusy(btn, true, 'Menyimpan...');

    var payload = {
      token: state.adminToken,
      formId: String(document.getElementById('builderFormId').value || '').trim(),
      judul: judul,
      kategori: String(document.getElementById('builderKategori').value || 'Lainnya'),
      deskripsi: String(document.getElementById('builderDeskripsi').value || ''),
      status: String(document.getElementById('builderStatus').value || 'Aktif'),
      batasWaktu: batasWaktuIso,
      kolom: state.builderFields
    };

    callGas(
      'saveFormConfig',
      payload,
      function () {
        setButtonBusy(btn, false, null, 'Simpan Formulir');
        closeModal('formBuilderModal');
        // Invalidasi cache & muat ulang
        appCache.adminDashboard = null;
        appCache.publicForms = null;
        appCache.responsesByKey = {};
        loadAdminDashboard(true);
        refreshPublicFormsCache();
        showToast('Konfigurasi formulir berhasil disimpan!', 'success');
      },
      function (err) {
        setButtonBusy(btn, false, null, 'Simpan Formulir');
        handleAdminError(err);
      }
    );
  }

  function refreshPublicFormsCache() {
    callGas('getPublicBootstrap', '', function (res) {
      appCache.publicForms = res.activeForms || [];
    });
  }

  function handleToggleFormStatus(formId) {
    // Optimistic UI update
    var target = findAdminFormById(formId);
    if (target) {
      target.status = (target.status === 'Aktif') ? 'Nonaktif' : 'Aktif';
      renderAdminDashboard(appCache.adminDashboard);
    }

    callGas(
      'toggleFormStatus',
      { token: state.adminToken, formId: formId },
      function (res) {
        appCache.adminDashboard = null;
        appCache.publicForms = null;
        loadAdminDashboard(true);
        refreshPublicFormsCache();
        showToast('Status formulir diubah menjadi ' + res.status + '.', 'success');
      },
      function (err) {
        appCache.adminDashboard = null;
        loadAdminDashboard(true);
        handleAdminError(err);
      }
    );
  }

  function handleDeleteForm(formObj) {
    if ((state.adminRole || 'Admin') !== 'Admin') {
      showToast('Hanya Admin yang dapat menghapus formulir.', 'error');
      return;
    }
    askConfirm(
      'Hapus Formulir Permanen',
      'Yakin ingin menghapus formulir "' + formObj.judul + '" (' + formObj.formId + ')? Seluruh data respon peserta dan file lampiran di formulir ini akan terhapus permanen.',
      function () {
        setGlobalDataLoading(true, 'Menghapus formulir...');
        callGas(
          'deleteForm',
          { token: state.adminToken, formId: formObj.formId },
          function () {
            setGlobalDataLoading(false);
            appCache.adminDashboard = null;
            appCache.publicForms = null;
            appCache.responsesByKey = {};
            if (state.rekapQuery.formId === formObj.formId) {
              state.rekapQuery.formId = '';
              var rSel = document.getElementById('rekapFormSelect');
              if (rSel) rSel.value = '';
            }
            loadAdminDashboard(true);
            refreshPublicFormsCache();
            showToast('Formulir "' + formObj.judul + '" berhasil dihapus permanen.', 'success');
          },
          function (err) {
            setGlobalDataLoading(false);
            handleAdminError(err);
          }
        );
      }
    );
  }

  /* ======================================================================
   * SHARE MODAL (QR CODE & COPY LINK)
   * ====================================================================== */

  function buildFormShareUrl(form) {
    var baseUrl = hasGasBackend()
      ? (SERVER_WEBAPP_URL || window.location.href.split('?')[0])
      : (window.location.origin + window.location.pathname);
    var sep = baseUrl.indexOf('?') !== -1 ? '&' : '?';
    return baseUrl + sep + 'form=' + encodeURIComponent(form.formId);
  }

  function openFormPreviewModal(form) {
    var s = appCache.settings || {};
    var isActive = form.status === 'Aktif';
    var badgeEl = document.getElementById('previewFormStatusBadge');
    badgeEl.textContent = form.status || 'Nonaktif';
    badgeEl.className = 'badge ' + (isActive ? 'badge-success' : 'badge-muted');

    renderLogoInto(document.getElementById('previewFormLogo'), s.logoData);
    document.getElementById('previewFormInstansi').textContent = s.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR';
    document.getElementById('previewFormTitle').textContent = form.judul || '';
    document.getElementById('previewFormCategory').textContent = form.kategori || 'Lainnya';
    document.getElementById('previewFormIdLabel').textContent = form.formId || '';
    document.getElementById('previewFormDesc').textContent = form.deskripsi || '';

    var timerWrap = document.getElementById('previewFormTimerInfo');
    if (form.batasWaktu) {
      document.getElementById('previewFormDeadlineLabel').textContent = 'Tutup otomatis: ' + formatReadableDeadline(form.batasWaktu);
      timerWrap.classList.remove('hidden');
    } else {
      timerWrap.classList.add('hidden');
    }

    document.getElementById('previewFieldsContainer').innerHTML = buildFormFieldsHtml(form.kolom || [], true);

    var openTabBtn = document.getElementById('btnOpenPublicFormTab');
    if (isActive) {
      openTabBtn.href = buildFormShareUrl(form);
      openTabBtn.classList.remove('hidden');
    } else {
      openTabBtn.href = '#';
      openTabBtn.classList.add('hidden');
    }

    openModal('formPreviewModal');
  }

  function openShareModal(form) {
    state.activeShareForm = form;
    var formUrl = buildFormShareUrl(form);

    document.getElementById('shareFormTitle').textContent = form.judul;
    document.getElementById('shareFormIdLabel').textContent = form.formId + ' (' + form.kategori + ')';
    document.getElementById('shareLinkInput').value = formUrl;

    var qrWrap = document.getElementById('shareQrContainer');
    qrWrap.innerHTML = '';

    if (typeof qrcode !== 'undefined') {
      var qr = qrcode(0, 'M');
      qr.addData(formUrl);
      qr.make();
      var modCount = qr.getModuleCount();
      var size = 196;
      var cell = Math.floor(size / modCount);
      var realSize = cell * modCount;

      var canvas = document.createElement('canvas');
      canvas.id = 'generatedQrCanvas';
      canvas.width = realSize;
      canvas.height = realSize;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, realSize, realSize);
      ctx.fillStyle = '#0F172A';
      for (var r = 0; r < modCount; r++) {
        for (var c = 0; c < modCount; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      }
      qrWrap.appendChild(canvas);
    } else {
      qrWrap.innerHTML = '<div style="font-size:12.5px; color:var(--text-muted); padding:16px;">QR Code otomatis membutuhkan koneksi internet untuk memuat generator. Anda tetap dapat menyalin link di bawah ini.</div>';
    }

    openModal('shareModal');
  }

  /* ======================================================================
   * REKAP RESPONSES, EXPORT CSV & PRINT PDF DAFTAR HADIR
   * ====================================================================== */

  function getRekapCacheKey() {
    var q = state.rekapQuery;
    return [q.formId, q.search, q.dateFrom, q.dateTo, q.limit, q.offset].join('|');
  }

  function loadRekapResponses(forceRefresh) {
    var formId = state.rekapQuery.formId;
    if (!formId) {
      document.getElementById('rekapThead').innerHTML = '';
      document.getElementById('rekapTbody').innerHTML = '<tr><td style="text-align:center; padding:28px; color:var(--text-muted);">Silakan pilih formulir terlebih dahulu.</td></tr>';
      document.getElementById('rekapPagination').innerHTML = '';
      return;
    }

    var key = getRekapCacheKey();
    if (!forceRefresh && appCache.responsesByKey[key]) {
      renderRekapTable(appCache.responsesByKey[key]);
      return;
    }

    document.getElementById('rekapSummaryText').textContent = 'Memuat data dari database...';
    setGlobalDataLoading(true, 'Memuat data rekap peserta...');
    callGas(
      'getFormResponses',
      {
        token: state.adminToken,
        formId: formId,
        search: state.rekapQuery.search,
        dateFrom: state.rekapQuery.dateFrom,
        dateTo: state.rekapQuery.dateTo,
        limit: state.rekapQuery.limit,
        offset: state.rekapQuery.offset
      },
      function (res) {
        setGlobalDataLoading(false);
        appCache.responsesByKey[key] = res;
        renderRekapTable(res);
      },
      function (err) {
        setGlobalDataLoading(false);
        document.getElementById('rekapSummaryText').textContent = 'Gagal memuat data.';
        handleAdminError(err);
      }
    );
  }

  function renderRekapTable(data) {
    var form = data.form;
    var cols = form.kolom || [];
    var rows = data.rows || [];

    document.getElementById('rekapSummaryText').textContent =
      'Menampilkan ' + rows.length + ' dari ' + data.filteredCount + ' hasil filter (Total keseluruhan: ' + data.totalCount + ' data).';

    var theadHtml = '<tr><th>No. Bukti &amp; Waktu</th>';
    for (var c = 0; c < cols.length; c++) {
      theadHtml += '<th>' + escHtml(cols[c].label) + '</th>';
    }
    theadHtml += '<th>Aksi</th></tr>';
    document.getElementById('rekapThead').innerHTML = theadHtml;

    if (!rows.length) {
      document.getElementById('rekapTbody').innerHTML = '<tr><td colspan="' + (cols.length + 2) + '" style="text-align:center; padding:28px; color:var(--text-muted);">Belum ada data pengisian pada filter ini.</td></tr>';
    } else {
      var tbodyHtml = '';
      for (var r = 0; r < rows.length; r++) {
        var item = rows[r];
        tbodyHtml += '<tr>';
        tbodyHtml += '<td><div style="font-weight:700;">' + escHtml(item.submisiId) + '</div><div style="font-size:11.5px; color:var(--text-muted);">' + escHtml(item.waktuIsi) + '</div></td>';

        for (var k = 0; k < cols.length; k++) {
          var colDef = cols[k];
          var val = (item.values && item.values[colDef.id]) ? item.values[colDef.id] : '';
          if (colDef.tipe === 'signature' && val && val.indexOf('data:image/') === 0) {
            tbodyHtml += '<td><img class="sig-thumb" src="' + escHtml(val) + '" alt="TTD" data-preview-sig="' + escHtml(item.submisiId) + '" data-col-id="' + escHtml(colDef.id) + '"></td>';
          } else if (colDef.tipe === 'pdf' && val && val.indexOf('https://') === 0) {
            tbodyHtml += '<td><a class="btn btn-secondary btn-sm" href="' + escHtml(val) + '" target="_blank" rel="noopener noreferrer">Buka PDF</a></td>';
          } else if (colDef.tipe === 'image' && val && (val.indexOf('https://') === 0 || val.indexOf('data:image/') === 0)) {
            tbodyHtml += '<td><a href="' + escHtml(val) + '" target="_blank" rel="noopener noreferrer" title="Klik untuk melihat foto ukuran penuh"><img class="sig-thumb" src="' + escHtml(val) + '" alt="Foto" style="object-fit:cover;"></a></td>';
          } else {
            tbodyHtml += '<td>' + (val ? escHtml(val) : '<span style="color:var(--text-light);">-</span>') + '</td>';
          }
        }

        tbodyHtml += '<td><button type="button" class="btn btn-danger btn-sm" data-delete-submisi="' + escHtml(item.submisiId) + '">Hapus</button></td>';
        tbodyHtml += '</tr>';
      }
      document.getElementById('rekapTbody').innerHTML = tbodyHtml;
    }

    renderPaginationBar(
      'rekapPagination',
      data.filteredCount,
      data.limit,
      data.offset,
      function (newOffset) {
        state.rekapQuery.offset = newOffset;
        loadRekapResponses(false);
      }
    );
  }

  function handleDeleteSubmisi(submisiId) {
    var formId = state.rekapQuery.formId;
    if (!formId) return;
    askConfirm(
      'Hapus Data Peserta',
      'Yakin ingin menghapus data dengan nomor bukti ' + submisiId + ' dari Google Sheets? Tindakan ini tidak dapat dibatalkan.',
      function () {
        callGas(
          'deleteFormResponse',
          { token: state.adminToken, formId: formId, submisiId: submisiId },
          function () {
            appCache.responsesByKey = {};
            appCache.adminDashboard = null;
            loadRekapResponses(true);
            loadAdminDashboard(true);
            showToast('Data berhasil dihapus.', 'success');
          },
          function (err) {
            handleAdminError(err);
          }
        );
      }
    );
  }

  function handleExportExcel() {
    var formId = state.rekapQuery.formId;
    if (!formId) {
      showToast('Pilih formulir terlebih dahulu.', 'error');
      return;
    }
    var btn = document.getElementById('btnExportCsv');
    setButtonBusy(btn, true, 'Menyiapkan Excel...');

    callGas(
      'exportFormResponsesAll',
      {
        token: state.adminToken,
        formId: formId,
        search: state.rekapQuery.search,
        dateFrom: state.rekapQuery.dateFrom,
        dateTo: state.rekapQuery.dateTo,
        logType: 'excel'
      },
      function (res) {
        setButtonBusy(btn, false);
        var cols = res.form.kolom || [];
        var rows = res.rows || [];
        if (!rows.length) {
          showToast('Tidak ada data untuk diunduh.', 'error');
          return;
        }

        function safeExcelCell(v) {
          var s = String(v == null ? '' : v);
          var firstCh = s.charAt(0);
          if (firstCh === '=' || firstCh === '+' || firstCh === '-' || firstCh === '@') {
            return "'" + s;
          }
          return s;
        }

        var headerRow = ['No', 'No. Bukti', 'Waktu Pengisian'];
        for (var c = 0; c < cols.length; c++) {
          headerRow.push(safeExcelCell(cols[c].label));
        }
        var matrix = [headerRow];

        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          var rowArr = [r + 1, safeExcelCell(row.submisiId), safeExcelCell(row.waktuIsi)];
          for (var k = 0; k < cols.length; k++) {
            var colDef = cols[k];
            var val = (row.values && row.values[colDef.id]) ? row.values[colDef.id] : '';
            if (colDef.tipe === 'signature') {
              val = val ? '[Tanda Tangan Digital Tersimpan]' : '';
            }
            rowArr.push(safeExcelCell(val));
          }
          matrix.push(rowArr);
        }

        if (typeof XLSX !== 'undefined' && XLSX && XLSX.utils) {
          var wb = XLSX.utils.book_new();
          var ws = XLSX.utils.aoa_to_sheet(matrix);
          var colWidths = [];
          for (var ci = 0; ci < headerRow.length; ci++) {
            var maxLen = String(headerRow[ci] || '').length;
            for (var ri = 1; ri < Math.min(matrix.length, 60); ri++) {
              var cellLen = String(matrix[ri][ci] || '').length;
              if (cellLen > maxLen) maxLen = cellLen;
            }
            colWidths.push({ wch: Math.min(48, Math.max(12, maxLen + 3)) });
          }
          ws['!cols'] = colWidths;
          var rawSheetTitle = String(res.form.judul || 'Rekap').replace(/[\\\/?*\[\]:]/g, '').slice(0, 28) || 'Rekap';
          XLSX.utils.book_append_sheet(wb, ws, rawSheetTitle);
          XLSX.writeFile(wb, 'Rekap-' + res.form.formId + '.xlsx');
          showToast('File Excel (.xlsx) berhasil diunduh.', 'success');
        } else {
          // Fallback SpreadsheetML XML (.xls) jika CDN SheetJS tidak terjangkau
          var xml = '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
            '<Worksheet ss:Name="Rekap"><Table>';
          for (var xr = 0; xr < matrix.length; xr++) {
            xml += '<Row>';
            for (var xc = 0; xc < matrix[xr].length; xc++) {
              xml += '<Cell><Data ss:Type="String">' + escHtml(matrix[xr][xc]) + '</Data></Cell>';
            }
            xml += '</Row>';
          }
          xml += '</Table></Worksheet></Workbook>';
          var blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'Rekap-' + res.form.formId + '.xls';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          showToast('File Excel (.xls) berhasil diunduh.', 'success');
        }
      },
      function (err) {
        setButtonBusy(btn, false);
        handleAdminError(err);
      }
    );
  }

  function handlePrintPdf() {
    var formId = state.rekapQuery.formId;
    if (!formId) {
      showToast('Pilih formulir terlebih dahulu.', 'error');
      return;
    }
    var btn = document.getElementById('btnPrintPdf');
    setButtonBusy(btn, true, 'Menyiapkan Cetak...');

    callGas(
      'exportFormResponsesAll',
      {
        token: state.adminToken,
        formId: formId,
        search: state.rekapQuery.search,
        dateFrom: state.rekapQuery.dateFrom,
        dateTo: state.rekapQuery.dateTo,
        logType: 'pdf'
      },
      function (res) {
        setButtonBusy(btn, false);
        var cols = res.form.kolom || [];
        var rows = res.rows || [];
        if (!rows.length) {
          showToast('Tidak ada data untuk dicetak.', 'error');
          return;
        }

        var s = appCache.settings || {};
        var logoMarkup = s.logoData
          ? '<img src="' + escHtml(s.logoData) + '" alt="Logo BAN-PDM">'
          : getDefaultBanPdmLogoHtml();

        var html = '<div class="print-kop">' +
          '<div class="print-kop-logo">' + logoMarkup + '</div>' +
          '<div>' +
            '<div style="font-size:16px; font-weight:700; color:#1E3A8A;">' + escHtml(s.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR') + '</div>' +
            '<div style="font-size:12px; color:#475569;">' + escHtml(s.subjudulInstansi || '') + '</div>' +
            '<div style="font-size:14px; font-weight:700; margin-top:4px;">' + escHtml(res.form.judul) + '</div>' +
          '</div>' +
        '</div>';

        html += '<div style="font-size:11px; margin-bottom:10px; color:#475569;">Total Peserta: ' + rows.length + ' &bull; ID Form: ' + escHtml(res.form.formId) + '</div>';
        html += '<table class="print-table"><thead><tr><th style="width:36px;">No</th><th>Waktu</th>';
        for (var c = 0; c < cols.length; c++) {
          html += '<th>' + escHtml(cols[c].label) + '</th>';
        }
        html += '</tr></thead><tbody>';

        for (var r = 0; r < rows.length; r++) {
          var item = rows[r];
          html += '<tr><td>' + (r + 1) + '</td><td>' + escHtml(item.waktuIsi) + '</td>';
          for (var k = 0; k < cols.length; k++) {
            var colDef = cols[k];
            var val = (item.values && item.values[colDef.id]) ? item.values[colDef.id] : '';
            if (colDef.tipe === 'signature' && val && val.indexOf('data:image/') === 0) {
              html += '<td><img class="print-sig-img" src="' + escHtml(val) + '" alt="TTD"></td>';
            } else if (colDef.tipe === 'image' && val && (val.indexOf('https://') === 0 || val.indexOf('data:image/') === 0)) {
              html += '<td><img class="print-sig-img" src="' + escHtml(val) + '" alt="Foto"></td>';
            } else {
              html += '<td>' + escHtml(val || '-') + '</td>';
            }
          }
          html += '</tr>';
        }
        html += '</tbody></table>';

        document.getElementById('printSection').innerHTML = html;
        setTimeout(function () {
          window.print();
        }, 150);
      },
      function (err) {
        setButtonBusy(btn, false);
        handleAdminError(err);
      }
    );
  }

  /* ======================================================================
   * SETTINGS (LOGO BAN PDM UPLOAD & PIN CHANGE)
   * ====================================================================== */

  var pendingLogoData = '';

  function renderThemePicker(selectedThemeId) {
    var grid = document.getElementById('themePickerGrid');
    var hiddenInput = document.getElementById('settingTemaAktif');
    if (!grid || !hiddenInput) return;
    var currentId = selectedThemeId || 'ntt-sabana';
    hiddenInput.value = currentId;

    var html = '';
    for (var i = 0; i < NTT_THEMES.length; i++) {
      var th = NTT_THEMES[i];
      var isAct = th.id === currentId;
      html += '<button type="button" class="theme-option-card' + (isAct ? ' active' : '') + '" data-theme-pick="' + escHtml(th.id) + '">'
        + '<div class="theme-swatch" style="background:' + escHtml(th.swatch) + ';"></div>'
        + '<div class="theme-option-name">' + escHtml(th.name) + '</div>'
        + '<div class="theme-option-desc">' + escHtml(th.desc) + '</div>'
        + '</button>';
    }
    grid.innerHTML = html;

    var btns = grid.querySelectorAll('[data-theme-pick]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        var picked = this.getAttribute('data-theme-pick');
        renderThemePicker(picked);
        applyThemeToUi(picked);
        showToast('Pratinjau tema diterapkan. Klik "Simpan Pengaturan" untuk menyimpan permanen.', 'success');
      });
    }
  }

  function populateSettingsForm() {
    var s = appCache.settings || {};
    document.getElementById('settingNamaInstansi').value = s.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR';
    document.getElementById('settingSubjudul').value = s.subjudulInstansi || '';
    document.getElementById('currentAdminUserLabel').textContent = state.adminUsername || '-';
    renderThemePicker(s.temaAktif || 'ntt-sabana');
    document.getElementById('settingGoogleClientId').value = s.googleClientId || '';
    document.getElementById('settingAdminGoogleEmails').value = state.adminGoogleEmails || '';
    pendingLogoData = s.logoData || '';
    document.getElementById('settingLogoUrl').value = (pendingLogoData.indexOf('https://') === 0) ? pendingLogoData : '';
    renderLogoInto(document.getElementById('settingLogoPreview'), pendingLogoData);
  }

  function handleLogoFileSelected(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var maxW = 220;
        var scale = img.width > maxW ? (maxW / img.width) : 1;
        var w = Math.max(1, Math.round(img.width * scale));
        var h = Math.max(1, Math.round(img.height * scale));
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        var compressed = canvas.toDataURL('image/png');
        if (compressed.length > 45000) {
          compressed = canvas.toDataURL('image/jpeg', 0.85);
        }
        if (compressed.length > 46000) {
          showToast('File logo terlalu kompleks/besar. Coba gambar PNG yang lebih sederhana.', 'error');
          return;
        }
        pendingLogoData = compressed;
        document.getElementById('settingLogoUrl').value = '';
        renderLogoInto(document.getElementById('settingLogoPreview'), pendingLogoData);
        showToast('Pratinjau logo siap. Klik "Simpan Pengaturan" untuk menerapkan.', 'success');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function handleSaveSettings(event) {
    event.preventDefault();
    var urlInput = String(document.getElementById('settingLogoUrl').value || '').trim();
    var finalLogo = urlInput || pendingLogoData;

    var btn = document.getElementById('btnSaveSettings');
    setButtonBusy(btn, true, 'Menyimpan...');

    callGas(
      'saveSystemSettings',
      {
        token: state.adminToken,
        namaInstansi: document.getElementById('settingNamaInstansi').value,
        subjudulInstansi: document.getElementById('settingSubjudul').value,
        logoData: finalLogo,
        temaAktif: document.getElementById('settingTemaAktif').value,
        googleClientId: document.getElementById('settingGoogleClientId').value,
        adminGoogleEmails: document.getElementById('settingAdminGoogleEmails').value
      },
      function (res) {
        setButtonBusy(btn, false, null, 'Simpan Pengaturan');
        appCache.settings = res.settings;
        if (res.hasOwnProperty('adminGoogleEmails')) {
          state.adminGoogleEmails = res.adminGoogleEmails || '';
        }
        appCache.adminDashboard = null;
        applySettingsToUi();
        showToast('Pengaturan, Tema NTT & Konfigurasi Google berhasil disimpan!', 'success');
      },
      function (err) {
        setButtonBusy(btn, false, null, 'Simpan Pengaturan');
        handleAdminError(err);
      }
    );
  }

  function handleChangePinSubmit(event) {
    event.preventDefault();
    var newUsername = String(document.getElementById('inputNewUsername').value || '').trim();
    var oldPin = String(document.getElementById('inputOldPin').value || '').trim();
    var newPin = String(document.getElementById('inputNewPin').value || '').trim();
    var confirmPin = String(document.getElementById('inputConfirmNewPin').value || '').trim();

    if (!oldPin) {
      showToast('PIN saat ini wajib diisi untuk verifikasi.', 'error');
      return;
    }
    if (!newUsername && !newPin) {
      showToast('Isi Username baru atau PIN baru yang ingin diubah.', 'error');
      return;
    }
    if (newUsername && (newUsername.length < 3 || /\s/.test(newUsername))) {
      showToast('Username baru minimal 3 karakter dan tanpa spasi.', 'error');
      return;
    }
    if (newPin && newPin.length < 4) {
      showToast('PIN baru minimal 4 karakter.', 'error');
      return;
    }
    if (newPin && newPin !== confirmPin) {
      showToast('Konfirmasi PIN baru tidak cocok.', 'error');
      return;
    }

    var btn = document.getElementById('btnSaveNewPin');
    setButtonBusy(btn, true, 'Memperbarui...');

    callGas(
      'changeAdminPin',
      { token: state.adminToken, oldPin: oldPin, newPin: newPin, newUsername: newUsername },
      function (res) {
        setButtonBusy(btn, false, null, 'Simpan Username / PIN');
        if (res && res.token) {
          state.adminToken = res.token;
          saveAdminTokenStorage(res.token);
          startAdminSessionWatch();
        }
        if (res && res.username) {
          state.adminUsername = res.username;
          document.getElementById('currentAdminUserLabel').textContent = state.adminUsername;
        }
        document.getElementById('changePinForm').reset();
        showToast('Kredensial Admin berhasil diperbarui.', 'success');
      },
      function (err) {
        setButtonBusy(btn, false, null, 'Simpan Username / PIN');
        handleAdminError(err);
      }
    );
  }

  /* ======================================================================
   * RIWAYAT AKTIVITAS & KELOLA USER (KHUSUS ADMIN)
   * ====================================================================== */

  function loadActivityLogs(forceRefresh) {
    if ((state.adminRole || 'Admin') !== 'Admin') return;
    document.getElementById('activitySummaryText').textContent = 'Memuat riwayat aktivitas sistem...';
    setGlobalDataLoading(true, 'Memuat riwayat aktivitas...');

    callGas(
      'getActivityLogs',
      {
        token: state.adminToken,
        search: state.activityQuery.search,
        roleFilter: state.activityQuery.roleFilter,
        dateFrom: state.activityQuery.dateFrom,
        dateTo: state.activityQuery.dateTo,
        limit: state.activityQuery.limit,
        offset: state.activityQuery.offset
      },
      function (res) {
        setGlobalDataLoading(false);
        var logs = res.logs || [];
        document.getElementById('activitySummaryText').textContent =
          'Menampilkan ' + logs.length + ' dari ' + res.filteredCount + ' log (Total keseluruhan: ' + res.totalCount + ' aktivitas).';

        var tbody = document.getElementById('activityTbody');
        if (!logs.length) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:28px; color:var(--text-muted);">Belum ada riwayat aktivitas yang sesuai filter.</td></tr>';
        } else {
          var html = '';
          for (var i = 0; i < logs.length; i++) {
            var lg = logs[i];
            var roleCls = (lg.peran === 'Admin') ? 'badge-navy' : (lg.peran === 'User' ? 'badge-success' : 'badge-muted');
            html += '<tr>' +
              '<td style="white-space:nowrap;"><div>' + escHtml(lg.waktu) + '</div><div style="font-size:11px; color:var(--text-light);">' + escHtml(lg.logId) + '</div></td>' +
              '<td data-label="Aktor"><div style="font-weight:700;">' + escHtml(lg.aktor) + '</div><span class="badge ' + roleCls + '">' + escHtml(lg.peran) + '</span></td>' +
              '<td data-label="Aksi" style="font-weight:600;">' + escHtml(lg.aksi) + '</td>' +
              '<td data-label="Target">' + escHtml(lg.target || '-') + '</td>' +
              '<td data-label="Detail" class="cell-actions">' + escHtml(lg.detail || '-') + '</td>' +
            '</tr>';
          }
          tbody.innerHTML = html;
        }

        renderPaginationBar(
          'activityPagination',
          res.filteredCount,
          res.limit,
          res.offset,
          function (newOffset) {
            state.activityQuery.offset = newOffset;
            loadActivityLogs(true);
          }
        );
      },
      function (err) {
        setGlobalDataLoading(false);
        handleAdminError(err);
      }
    );
  }

  function renderUsersTable(users) {
    var tbody = document.getElementById('usersTbody');
    if (!tbody) return;
    if (!users || !users.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">Belum ada User Operator yang ditambahkan.</td></tr>';
      return;
    }
    var html = '';
    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      var badgeCls = (u.status === 'Aktif') ? 'badge-success' : 'badge-muted';
      var toggleTxt = (u.status === 'Aktif') ? 'Nonaktifkan' : 'Aktifkan';
      html += '<tr>' +
        '<td><div style="font-weight:700;">' + escHtml(u.username) + '</div><div style="font-size:11.5px; color:var(--text-light);">' + escHtml(u.userId) + '</div></td>' +
        '<td data-label="Nama">' + escHtml(u.namaLengkap) + '</td>' +
        '<td data-label="Email Google">' + (u.emailGoogle ? escHtml(u.emailGoogle) : '<span style="color:var(--text-light);">-</span>') + '</td>' +
        '<td data-label="Status"><span class="badge ' + badgeCls + '">' + escHtml(u.status) + '</span></td>' +
        '<td class="cell-actions"><div style="display:flex; gap:6px; flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-user-action="edit" data-uid="' + escHtml(u.userId) + '">Edit</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-user-action="toggle" data-uid="' + escHtml(u.userId) + '">' + toggleTxt + '</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-user-action="delete" data-uid="' + escHtml(u.userId) + '">Hapus</button>' +
        '</div></td>' +
      '</tr>';
    }
    tbody.innerHTML = html;
  }

  function resetUserForm() {
    document.getElementById('userEditId').value = '';
    document.getElementById('userAccountForm').reset();
    document.getElementById('userInputPinLabel').innerHTML = 'PIN User (Min. 4 Karakter) <span class="req-star">*</span>';
    document.getElementById('userInputPin').placeholder = 'Masukkan PIN...';
    document.getElementById('btnSaveUser').textContent = 'Tambah User';
    document.getElementById('btnCancelUserEdit').classList.add('hidden');
  }

  function handleSaveUserAccount(event) {
    event.preventDefault();
    var userId = String(document.getElementById('userEditId').value || '').trim();
    var username = String(document.getElementById('userInputUsername').value || '').trim();
    var namaLengkap = String(document.getElementById('userInputNama').value || '').trim();
    var pin = String(document.getElementById('userInputPin').value || '').trim();
    var emailGoogle = String(document.getElementById('userInputEmailGoogle').value || '').trim();

    if (username.length < 3 || /\s/.test(username)) {
      showToast('Username User minimal 3 karakter dan tanpa spasi.', 'error');
      return;
    }
    if (!namaLengkap) {
      showToast('Nama lengkap User wajib diisi.', 'error');
      return;
    }
    if (!userId && pin.length < 4) {
      showToast('PIN User baru minimal 4 karakter.', 'error');
      return;
    }
    if (userId && pin && pin.length < 4) {
      showToast('PIN baru minimal 4 karakter.', 'error');
      return;
    }

    var btn = document.getElementById('btnSaveUser');
    setButtonBusy(btn, true, 'Menyimpan...');
    callGas(
      'saveUserAccount',
      {
        token: state.adminToken,
        userId: userId,
        username: username,
        namaLengkap: namaLengkap,
        pin: pin,
        emailGoogle: emailGoogle
      },
      function (res) {
        setButtonBusy(btn, false, null, userId ? 'Simpan Perubahan User' : 'Tambah User');
        state.usersList = res.users || [];
        renderUsersTable(state.usersList);
        resetUserForm();
        showToast(userId ? 'Akun User berhasil diperbarui.' : 'Akun User baru berhasil ditambahkan.', 'success');
      },
      function (err) {
        setButtonBusy(btn, false, null, userId ? 'Simpan Perubahan User' : 'Tambah User');
        handleAdminError(err);
      }
    );
  }

  /* ======================================================================
   * SHARED PAGINATION HELPER
   * ====================================================================== */

  function renderPaginationBar(containerId, total, limit, offset, onPageChange) {
    var el = document.getElementById(containerId);
    if (!total || total <= limit) {
      el.innerHTML = total ? ('<div>Total ' + total + ' item</div>') : '';
      return;
    }
    var currentPage = Math.floor(offset / limit) + 1;
    var totalPages = Math.ceil(total / limit);

    el.innerHTML = '<div>Halaman ' + currentPage + ' dari ' + totalPages + ' (' + total + ' data)</div>' +
      '<div style="display:flex; gap:6px;">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-pg="prev"' + (offset <= 0 ? ' disabled' : '') + '>Sebelumnya</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-pg="next"' + (offset + limit >= total ? ' disabled' : '') + '>Berikutnya</button>' +
      '</div>';

    var prevBtn = el.querySelector('[data-pg="prev"]');
    var nextBtn = el.querySelector('[data-pg="next"]');
    if (prevBtn) prevBtn.addEventListener('click', function () { onPageChange(Math.max(0, offset - limit)); });
    if (nextBtn) nextBtn.addEventListener('click', function () { onPageChange(offset + limit); });
  }

  /* ======================================================================
   * EVENT DELEGATION & DOM BINDINGS
   * ====================================================================== */

  document.addEventListener('click', function (e) {
    // Tutup dropdown Menu jika klik di luar nav-actions
    if (!e.target.closest('.nav-actions')) {
      document.getElementById('navOverflowMenu').classList.remove('open');
    }

    // Navbar switch (Klik kiri SPA instan; Klik kanan/Ctrl+Klik buka tab baru via href)
    var navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      if (isNewTabClickEvent(e)) return;
      e.preventDefault();
      document.getElementById('navOverflowMenu').classList.remove('open');
      var target = navBtn.getAttribute('data-nav');
      if (target === 'admin') {
        enterAdminFlow();
      } else {
        renderPublicList();
        switchView('public');
      }
      return;
    }

    // Open public form card (mendukung klik kanan buka tab baru)
    var openFormBtn = e.target.closest('[data-open-form]');
    if (openFormBtn) {
      if (isNewTabClickEvent(e)) return;
      e.preventDefault();
      var fId = openFormBtn.getAttribute('data-open-form');
      var list = appCache.publicForms || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].formId === fId) {
          openPublicForm(list[i]);
          break;
        }
      }
      return;
    }

    // Clear signature pad
    var clearSigBtn = e.target.closest('[data-clear-sig]');
    if (clearSigBtn) {
      var sigFldId = clearSigBtn.getAttribute('data-clear-sig');
      if (state.signaturePads[sigFldId]) {
        state.signaturePads[sigFldId].clear();
      }
      return;
    }

    // Clear selected PDF file
    var clearPdfBtn = e.target.closest('[data-clear-pdf]');
    if (clearPdfBtn) {
      var pdfFldId = clearPdfBtn.getAttribute('data-clear-pdf');
      delete state.pdfFiles[pdfFldId];
      var fileInp = document.querySelector('[data-pdf-field="' + pdfFldId + '"]');
      if (fileInp) fileInp.value = '';
      var nameEl = document.getElementById('pdf_name_' + pdfFldId);
      if (nameEl) nameEl.textContent = 'Belum ada file PDF dipilih (Maks. 1 MB — dikompresi otomatis jika lebih).';
      clearPdfBtn.classList.add('hidden');
      return;
    }

    // Clear selected Image file
    var clearImgBtn = e.target.closest('[data-clear-img]');
    if (clearImgBtn) {
      var imgFldId = clearImgBtn.getAttribute('data-clear-img');
      delete state.imageFiles[imgFldId];
      var imgInp = document.querySelector('[data-img-field="' + imgFldId + '"]');
      if (imgInp) imgInp.value = '';
      var imgNameEl = document.getElementById('img_name_' + imgFldId);
      if (imgNameEl) imgNameEl.textContent = 'Belum ada gambar/foto dipilih (Maks. 300 KB — dikompresi otomatis jika lebih).';
      var imgPrevEl = document.getElementById('img_preview_' + imgFldId);
      if (imgPrevEl) {
        imgPrevEl.src = '';
        imgPrevEl.classList.add('hidden');
      }
      clearImgBtn.classList.add('hidden');
      return;
    }

    // Close modal
    var closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.getAttribute('data-close-modal'));
      return;
    }

    // Admin tabs (Klik kiri SPA instan; Klik kanan/Ctrl+Klik buka tab baru via href)
    var tabBtn = e.target.closest('[data-admin-tab]');
    if (tabBtn) {
      if (isNewTabClickEvent(e)) return;
      e.preventDefault();
      switchAdminTab(tabBtn.getAttribute('data-admin-tab'));
      return;
    }

    // Kelola User actions (edit, toggle status, delete)
    var userActBtn = e.target.closest('[data-user-action]');
    if (userActBtn) {
      var uAction = userActBtn.getAttribute('data-user-action');
      var uId = userActBtn.getAttribute('data-uid');
      var uObj = null;
      for (var ui = 0; ui < (state.usersList || []).length; ui++) {
        if (state.usersList[ui].userId === uId) { uObj = state.usersList[ui]; break; }
      }
      if (uAction === 'edit' && uObj) {
        document.getElementById('userEditId').value = uObj.userId;
        document.getElementById('userInputUsername').value = uObj.username;
        document.getElementById('userInputNama').value = uObj.namaLengkap;
        document.getElementById('userInputPin').value = '';
        document.getElementById('userInputEmailGoogle').value = uObj.emailGoogle || '';
        document.getElementById('userInputPinLabel').textContent = 'PIN Baru (Kosongkan jika tetap)';
        document.getElementById('userInputPin').placeholder = 'Kosongkan jika tidak ubah PIN';
        document.getElementById('btnSaveUser').textContent = 'Simpan Perubahan User';
        document.getElementById('btnCancelUserEdit').classList.remove('hidden');
        document.getElementById('userInputUsername').focus();
      } else if (uAction === 'toggle') {
        callGas('toggleUserStatus', { token: state.adminToken, userId: uId }, function (res) {
          state.usersList = res.users || [];
          renderUsersTable(state.usersList);
          showToast('Status User berhasil diubah.', 'success');
        }, handleAdminError);
      } else if (uAction === 'delete' && uObj) {
        askConfirm('Hapus Akun User', 'Yakin ingin menghapus akun User "' + uObj.username + '"?', function () {
          callGas('deleteUserAccount', { token: state.adminToken, userId: uId }, function (res) {
            state.usersList = res.users || [];
            renderUsersTable(state.usersList);
            showToast('Akun User berhasil dihapus.', 'success');
          }, handleAdminError);
        });
      }
      return;
    }

    // Admin form actions
    var formActionBtn = e.target.closest('[data-form-action]');
    if (formActionBtn) {
      var action = formActionBtn.getAttribute('data-form-action');
      var id = formActionBtn.getAttribute('data-id');
      var formObj = findAdminFormById(id);
      if (action === 'view' && formObj) {
        openFormPreviewModal(formObj);
      } else if (action === 'edit' && formObj) {
        openFormBuilder(formObj);
      } else if (action === 'share' && formObj) {
        openShareModal(formObj);
      } else if (action === 'toggle') {
        handleToggleFormStatus(id);
      } else if (action === 'delete' && formObj) {
        handleDeleteForm(formObj);
      } else if (action === 'rekap') {
        state.rekapQuery.formId = id;
        state.rekapQuery.offset = 0;
        document.getElementById('rekapFormSelect').value = id;
        switchAdminTab('responses');
      }
      return;
    }

    // Builder field actions (up, down, remove)
    var bfActionBtn = e.target.closest('[data-bf-action]');
    if (bfActionBtn) {
      syncBuilderFieldsFromDom();
      var bfAct = bfActionBtn.getAttribute('data-bf-action');
      var idx = Number(bfActionBtn.getAttribute('data-idx'));
      if (bfAct === 'up' && idx > 0) {
        var tmpUp = state.builderFields[idx - 1];
        state.builderFields[idx - 1] = state.builderFields[idx];
        state.builderFields[idx] = tmpUp;
      } else if (bfAct === 'down' && idx < state.builderFields.length - 1) {
        var tmpDown = state.builderFields[idx + 1];
        state.builderFields[idx + 1] = state.builderFields[idx];
        state.builderFields[idx] = tmpDown;
      } else if (bfAct === 'remove') {
        state.builderFields.splice(idx, 1);
      }
      renderBuilderFields();
      return;
    }

    // Preview signature image in Rekap
    var sigImg = e.target.closest('[data-preview-sig]');
    if (sigImg) {
      var subId = sigImg.getAttribute('data-preview-sig');
      document.getElementById('sigPreviewMeta').textContent = 'No. Bukti: ' + subId;
      document.getElementById('sigPreviewImg').src = sigImg.getAttribute('src');
      openModal('sigPreviewModal');
      return;
    }

    // Delete submission row
    var delSubBtn = e.target.closest('[data-delete-submisi]');
    if (delSubBtn) {
      handleDeleteSubmisi(delSubBtn.getAttribute('data-delete-submisi'));
    }
  });

  // Handler pilih file PDF atau Gambar/Foto (dengan kompresi otomatis di browser pengguna)
  document.getElementById('dynamicFieldsContainer').addEventListener('change', function (e) {
    var inp = e.target;
    if (!inp || !inp.getAttribute) return;

    var pdfFldId = inp.getAttribute('data-pdf-field');
    var imgFldId = inp.getAttribute('data-img-field');
    if (!pdfFldId && !imgFldId) return;

    var file = inp.files && inp.files[0];
    if (!file) return;

    if (pdfFldId) {
      var isPdfMime = file.type === 'application/pdf';
      var isPdfExt = file.name && file.name.toLowerCase().slice(-4) === '.pdf';
      if (!isPdfMime && !isPdfExt) {
        showToast('Hanya file berformat PDF (.pdf) yang diperbolehkan.', 'error');
        inp.value = '';
        return;
      }

      var nameEl = document.getElementById('pdf_name_' + pdfFldId);
      var clrBtn = document.getElementById('pdf_clear_' + pdfFldId);
      if (nameEl) {
        nameEl.textContent = file.size > MAX_PDF_BYTES
          ? ('Mengompresi PDF (' + formatBytesLabel(file.size) + ' -> target <= 1 MB)...')
          : 'Membaca file PDF...';
      }

      state.compressingCount++;
      compressPdfClientSide(file, function (progressText) {
        if (nameEl) nameEl.textContent = progressText;
      }).then(function (result) {
        state.compressingCount = Math.max(0, state.compressingCount - 1);
        state.pdfFiles[pdfFldId] = {
          fileName: result.fileName,
          fileSize: result.finalSize,
          rawFile: result.rawFile,
          dataUrl: result.dataUrl
        };
        if (nameEl) {
          nameEl.textContent = result.wasCompressed
            ? (result.fileName + ' (' + formatBytesLabel(result.originalSize) + ' -> ' + formatBytesLabel(result.finalSize) + ') - Siap dikirim')
            : (result.fileName + ' (' + formatBytesLabel(result.finalSize) + ') - Siap dikirim');
        }
        if (clrBtn) clrBtn.classList.remove('hidden');
        if (result.wasCompressed) {
          showToast('PDF dikompresi otomatis menjadi ' + formatBytesLabel(result.finalSize) + '.', 'success');
        }
      }).catch(function (err) {
        state.compressingCount = Math.max(0, state.compressingCount - 1);
        delete state.pdfFiles[pdfFldId];
        inp.value = '';
        if (nameEl) nameEl.textContent = 'Belum ada file PDF dipilih (Maks. 1 MB — dikompresi otomatis jika lebih).';
        if (clrBtn) clrBtn.classList.add('hidden');
        showToast((err && err.message) ? err.message : 'Gagal memproses file PDF.', 'error');
      });
      return;
    }

    if (imgFldId) {
      var isImgMime = /^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '');
      var isImgExt = /\.(jpe?g|png|webp)$/i.test(file.name || '');
      if (!isImgMime && !isImgExt) {
        showToast('Hanya gambar berformat JPG, PNG, atau WEBP yang diperbolehkan.', 'error');
        inp.value = '';
        return;
      }

      var imgNameEl = document.getElementById('img_name_' + imgFldId);
      var imgPrevEl = document.getElementById('img_preview_' + imgFldId);
      var imgClrBtn = document.getElementById('img_clear_' + imgFldId);
      if (imgNameEl) {
        imgNameEl.textContent = file.size > MAX_IMAGE_BYTES
          ? ('Mengompresi gambar (' + formatBytesLabel(file.size) + ' -> target <= 300 KB)...')
          : 'Membaca gambar...';
      }

      state.compressingCount++;
      compressImageClientSide(file).then(function (result) {
        state.compressingCount = Math.max(0, state.compressingCount - 1);
        state.imageFiles[imgFldId] = {
          fileName: result.fileName,
          fileSize: result.finalSize,
          rawFile: result.rawFile,
          dataUrl: result.dataUrl
        };
        if (imgNameEl) {
          imgNameEl.textContent = result.wasCompressed
            ? (result.fileName + ' (' + formatBytesLabel(result.originalSize) + ' -> ' + formatBytesLabel(result.finalSize) + ') - Siap dikirim')
            : (result.fileName + ' (' + formatBytesLabel(result.finalSize) + ') - Siap dikirim');
        }
        if (imgPrevEl) {
          imgPrevEl.src = result.dataUrl;
          imgPrevEl.classList.remove('hidden');
        }
        if (imgClrBtn) imgClrBtn.classList.remove('hidden');
        if (result.wasCompressed) {
          showToast('Gambar dikompresi otomatis menjadi ' + formatBytesLabel(result.finalSize) + '.', 'success');
        }
      }).catch(function (err) {
        state.compressingCount = Math.max(0, state.compressingCount - 1);
        delete state.imageFiles[imgFldId];
        inp.value = '';
        if (imgNameEl) imgNameEl.textContent = 'Belum ada gambar/foto dipilih (Maks. 300 KB — dikompresi otomatis jika lebih).';
        if (imgPrevEl) {
          imgPrevEl.src = '';
          imgPrevEl.classList.add('hidden');
        }
        if (imgClrBtn) imgClrBtn.classList.add('hidden');
        showToast((err && err.message) ? err.message : 'Gagal memproses file gambar.', 'error');
      });
    }
  });

  // Builder field type change triggers re-render to toggle Opsi vs Placeholder input
  document.getElementById('builderFieldsList').addEventListener('change', function (e) {
    if (e.target && e.target.getAttribute('data-bf') === 'tipe') {
      syncBuilderFieldsFromDom();
      renderBuilderFields();
    }
  });

  // Klik logo 5x cepat membuka login Panel Admin tersembunyi; klik normal kembali ke daftar form
  document.getElementById('brandHomeTrigger').addEventListener('click', function () {
    state.brandClickCount++;
    if (state.brandClickTimer) clearTimeout(state.brandClickTimer);
    if (state.brandClickCount >= 5) {
      state.brandClickCount = 0;
      enterAdminFlow();
      return;
    }
    state.brandClickTimer = setTimeout(function () {
      state.brandClickCount = 0;
    }, 1800);

    renderPublicList();
    switchView('public');
  });

  // Shortcut keyboard tersembunyi Ctrl + Shift + A untuk Admin
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      enterAdminFlow();
    }
  });

  document.getElementById('navOverflowToggle').addEventListener('click', function () {
    document.getElementById('navOverflowMenu').classList.toggle('open');
  });

  document.getElementById('btnBackToFormList').addEventListener('click', function () {
    renderPublicList();
  });

  document.getElementById('btnBackAfterExpired').addEventListener('click', function () {
    refreshPublicFormsCache();
    renderPublicList();
  });

  document.getElementById('builderEnableTimer').addEventListener('change', function () {
    var grp = document.getElementById('builderTimerGroup');
    grp.classList.toggle('hidden', !this.checked);
    if (!this.checked) {
      document.getElementById('builderBatasWaktu').value = '';
    }
  });

  document.getElementById('btnFillAgain').addEventListener('click', function () {
    if (state.selectedPublicForm) {
      openPublicForm(state.selectedPublicForm);
    }
  });

  document.getElementById('btnBackAfterSuccess').addEventListener('click', function () {
    renderPublicList();
  });

  document.getElementById('dynamicPublicForm').addEventListener('submit', handlePublicFormSubmit);
  document.getElementById('authModalForm').addEventListener('submit', handleAuthSubmit);
  document.getElementById('btnToggleAuthPin').addEventListener('click', function () {
    var pinInput = document.getElementById('authPinInput');
    if (!pinInput) return;
    pinInput.type = (pinInput.type === 'password') ? 'text' : 'password';
  });
  document.getElementById('btnGoogleLoginFallback').addEventListener('click', function () {
    if (hasGasBackend()) {
      showToast('Untuk login dengan Akun Google, buka portal lewat formbanpdmntt.my.id atau portal-form-banpdm.vercel.app.', 'error');
      return;
    }
    var cid = String((appCache.settings && appCache.settings.googleClientId) || '').trim();
    if (!cid) {
      showToast('Google OAuth Client ID belum diisi di database Supabase. Masuk memakai Username & PIN lalu simpan Client ID di tab Pengaturan.', 'error');
      return;
    }
    renderGoogleLoginWidget();
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try { window.google.accounts.id.prompt(); } catch (e) {}
    } else {
      showToast('Memuat tombol Login Google...', 'success');
    }
  });
  document.getElementById('btnCancelAdminLogin').addEventListener('click', function () {
    renderPublicList();
    switchView('public');
  });
  document.getElementById('formBuilderForm').addEventListener('submit', handleSaveFormBuilder);
  document.getElementById('settingsForm').addEventListener('submit', handleSaveSettings);
  document.getElementById('changePinForm').addEventListener('submit', handleChangePinSubmit);
  document.getElementById('userAccountForm').addEventListener('submit', handleSaveUserAccount);
  document.getElementById('btnCancelUserEdit').addEventListener('click', resetUserForm);

  document.getElementById('btnFilterActivity').addEventListener('click', function () {
    state.activityQuery.search = String(document.getElementById('activitySearchInput').value || '').trim();
    state.activityQuery.roleFilter = document.getElementById('activityRoleFilter').value;
    state.activityQuery.dateFrom = document.getElementById('activityDateFrom').value;
    state.activityQuery.dateTo = document.getElementById('activityDateTo').value;
    state.activityQuery.offset = 0;
    loadActivityLogs(true);
  });
  document.getElementById('btnRefreshActivity').addEventListener('click', function () {
    loadActivityLogs(true);
    showToast('Riwayat aktivitas diperbarui.', 'success');
  });

  window.addEventListener('storage', function (ev) {
    if (ev && ev.key === 'banpdm_admin_token' && !ev.newValue && state.adminToken) {
      stopAdminSessionWatch();
      state.adminToken = '';
      appCache.adminDashboard = null;
      appCache.responsesByKey = {};
      if (state.view === 'admin') {
        openAuthModal();
        showToast('Sesi ditutup karena Anda keluar di tab lain.', 'error');
      }
    }
  });

  document.getElementById('btnAdminRefresh').addEventListener('click', function () {
    appCache.adminDashboard = null;
    appCache.responsesByKey = {};
    loadAdminDashboard(true);
    if (state.adminTab === 'responses' && state.rekapQuery.formId) {
      loadRekapResponses(true);
    } else if (state.adminTab === 'activity' && (state.adminRole || 'Admin') === 'Admin') {
      loadActivityLogs(true);
    }
    showToast('Menyegarkan data terbaru dari Google Sheets...', 'success');
  });

  document.getElementById('btnAdminLogout').addEventListener('click', function () {
    performAdminLogout('Anda telah keluar dari Panel Admin.', false);
  });

  ['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach(function (evtName) {
    document.addEventListener(evtName, recordAdminActivity, { passive: true });
  });

  document.getElementById('btnNewForm').addEventListener('click', function () {
    openFormBuilder(null);
  });

  document.getElementById('btnAddBuilderField').addEventListener('click', function () {
    syncBuilderFieldsFromDom();
    state.builderFields.push({
      id: '',
      label: '',
      tipe: 'text',
      wajib: true,
      opsi: [],
      placeholder: ''
    });
    renderBuilderFields();
  });

  document.getElementById('btnApplyFormSearch').addEventListener('click', function () {
    state.formQuery.search = String(document.getElementById('adminFormSearch').value || '').trim();
    state.formQuery.statusFilter = document.getElementById('adminFormStatusFilter').value;
    state.formQuery.offset = 0;
    loadAdminDashboard(true);
  });

  document.getElementById('rekapFormSelect').addEventListener('change', function () {
    state.rekapQuery.formId = this.value;
    state.rekapQuery.offset = 0;
    loadRekapResponses(false);
  });

  document.getElementById('btnFilterRekap').addEventListener('click', function () {
    state.rekapQuery.formId = document.getElementById('rekapFormSelect').value;
    state.rekapQuery.search = String(document.getElementById('rekapSearchInput').value || '').trim();
    state.rekapQuery.dateFrom = document.getElementById('rekapDateFrom').value;
    state.rekapQuery.dateTo = document.getElementById('rekapDateTo').value;
    state.rekapQuery.offset = 0;
    loadRekapResponses(true);
  });

  document.getElementById('btnExportCsv').addEventListener('click', handleExportExcel);
  document.getElementById('btnPrintPdf').addEventListener('click', handlePrintPdf);

  document.getElementById('btnCopyShareLink').addEventListener('click', function () {
    var inp = document.getElementById('shareLinkInput');
    inp.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inp.value).then(function () {
        showToast('Link formulir disalin ke clipboard.', 'success');
      }).catch(function () {
        document.execCommand('copy');
        showToast('Link formulir disalin.', 'success');
      });
    } else {
      document.execCommand('copy');
      showToast('Link formulir disalin.', 'success');
    }
  });

  document.getElementById('btnDownloadQr').addEventListener('click', function () {
    var canvas = document.getElementById('generatedQrCanvas');
    if (!canvas) {
      showToast('QR Code belum tersedia.', 'error');
      return;
    }
    var link = document.createElement('a');
    link.download = 'QR-' + (state.activeShareForm ? state.activeShareForm.formId : 'Form') + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  document.getElementById('settingLogoFile').addEventListener('change', handleLogoFileSelected);
  document.getElementById('btnResetDefaultLogo').addEventListener('click', function () {
    pendingLogoData = '';
    document.getElementById('settingLogoUrl').value = '';
    renderLogoInto(document.getElementById('settingLogoPreview'), '');
    showToast('Logo dikembalikan ke bawaan BAN PDM. Klik "Simpan Pengaturan".', 'success');
  });

  document.getElementById('btnConfirmCancel').addEventListener('click', function () {
    state.confirmCallback = null;
    closeModal('confirmModal');
  });

  document.getElementById('btnConfirmOk').addEventListener('click', function () {
    var cb = state.confirmCallback;
    state.confirmCallback = null;
    closeModal('confirmModal');
    if (cb) cb();
  });

  // Jalankan saat halaman selesai dimuat
  bootstrap();
})();
