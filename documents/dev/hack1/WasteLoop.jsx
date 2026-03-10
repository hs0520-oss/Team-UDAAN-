import { useState, useEffect, useRef, useMemo } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   WASTELOOP v4 — Delhi Live Intelligence Platform
   Real Leaflet Map · 60 Delhi Bins · GPS Location · Route Assigner
   Garbage Picker Portal · Municipality Hotspot Command
   ═══════════════════════════════════════════════════════════════════════════ */

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap');
:root {
  --sf5:#EA580C;--sf4:#F97316;--sf3:#FB923C;
  --gr6:#059669;--gr5:#10B981;--gr4:#34D399;
  --bl7:#1D4ED8;--bl5:#3B82F6;--bl3:#93C5FD;
  --go5:#D97706;--go4:#F59E0B;--go3:#FCD34D;
  --rd5:#EF4444;--rd3:#FCA5A5;
  --pu5:#8B5CF6;--pu3:#C4B5FD;
  --bg0:#04080F;--bg9:#080D18;--bg8:#0C1220;--bg7:#111827;--bg6:#1C2537;
  --tp:#F8FAFC;--ts:#94A3B8;--tm:#475569;
  --bs:rgba(255,255,255,0.06);--bm:rgba(255,255,255,0.10);
  --fd:'Unbounded',sans-serif;--fb:'Outfit',sans-serif;--fm:'JetBrains Mono',monospace;
  --fh:'Noto Sans Devanagari',sans-serif;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:var(--fb);background:var(--bg0);color:var(--tp);overflow-x:hidden;line-height:1.6;}
::selection{background:rgba(234,88,12,.3);}
::-webkit-scrollbar{width:4px;height:4px;}
::-webkit-scrollbar-track{background:var(--bg9);}
::-webkit-scrollbar-thumb{background:var(--sf5);border-radius:2px;}

@keyframes fadeUp{from{opacity:0;transform:translateY(26px);}to{opacity:1;transform:translateY(0);}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.35;}}
@keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
@keyframes confetti{0%{transform:translateY(-10vh) rotate(0deg);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}
@keyframes scanLine{0%,100%{top:4%;}50%{top:90%;}}
@keyframes waveBar{0%,100%{transform:scaleY(.4);}50%{transform:scaleY(1);}}
@keyframes glow{0%,100%{box-shadow:0 0 0 0 rgba(234,88,12,0);}50%{box-shadow:0 0 0 8px rgba(234,88,12,.18);}}
@keyframes stepIn{from{opacity:0;transform:translateX(18px);}to{opacity:1;transform:translateX(0);}}
@keyframes timerP{0%,100%{color:var(--go3);}50%{color:var(--sf3);}}
@keyframes gradS{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
@keyframes hotRing{0%,100%{transform:scale(1);opacity:.5;}50%{transform:scale(1.12);opacity:.9;}}

.fu{animation:fadeUp .6s cubic-bezier(.16,1,.3,1) forwards;}
.fu1{animation:fadeUp .6s .1s cubic-bezier(.16,1,.3,1) forwards;opacity:0;}
.fu2{animation:fadeUp .6s .22s cubic-bezier(.16,1,.3,1) forwards;opacity:0;}
.fu3{animation:fadeUp .6s .34s cubic-bezier(.16,1,.3,1) forwards;opacity:0;}
.floating{animation:float 4s ease-in-out infinite;}
.si{animation:stepIn .4s cubic-bezier(.34,1.56,.64,1) forwards;}

.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:12px;border:none;font-family:var(--fb);font-weight:700;font-size:14px;cursor:pointer;transition:all .22s cubic-bezier(.34,1.56,.64,1);white-space:nowrap;position:relative;overflow:hidden;}
.btn::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.09);opacity:0;transition:opacity .18s;}
.btn:hover::after{opacity:1;}
.btn:disabled{opacity:.44;cursor:not-allowed;transform:none!important;}
.btn-sf{background:linear-gradient(135deg,var(--sf5),var(--sf4));color:#fff;box-shadow:0 4px 18px rgba(234,88,12,.38);}
.btn-sf:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(234,88,12,.55);}
.btn-gr{background:linear-gradient(135deg,var(--gr6),var(--gr5));color:#fff;box-shadow:0 4px 18px rgba(16,185,129,.32);}
.btn-gr:hover{transform:translateY(-2px);}
.btn-bl{background:linear-gradient(135deg,var(--bl7),var(--bl5));color:#fff;box-shadow:0 4px 18px rgba(59,130,246,.32);}
.btn-bl:hover{transform:translateY(-2px);}
.btn-pu{background:linear-gradient(135deg,var(--pu5),var(--bl7));color:#fff;box-shadow:0 4px 18px rgba(139,92,246,.32);}
.btn-pu:hover{transform:translateY(-2px);}
.btn-go{background:linear-gradient(135deg,var(--go5),var(--go4));color:#fff;}
.btn-gh{background:rgba(255,255,255,.06);color:var(--tp);border:1px solid var(--bm);}
.btn-gh:hover{background:rgba(255,255,255,.12);border-color:var(--sf4);}
.btn-dn{background:rgba(239,68,68,.1);color:var(--rd3);border:1px solid rgba(239,68,68,.3);}
.btn-sm{padding:7px 14px;font-size:12px;border-radius:9px;}
.btn-lg{padding:14px 34px;font-size:16px;border-radius:14px;}
.btn-xs{padding:4px 10px;font-size:11px;border-radius:7px;}

.card{background:var(--bg8);border:1px solid var(--bs);border-radius:18px;padding:20px;transition:all .22s;}
.card:hover{border-color:rgba(234,88,12,.2);transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.4);}
.card-gl{background:rgba(255,255,255,.03);backdrop-filter:blur(20px);border:1px solid var(--bm);border-radius:18px;padding:20px;}
.card-pn{background:rgba(245,158,11,.05);border:1px solid rgba(245,158,11,.22);border-radius:18px;padding:20px;animation:glow 3s ease-in-out infinite;}
.card-ok{background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.28);border-radius:18px;padding:20px;}
.card-er{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.22);border-radius:18px;padding:20px;}
.card-mu{background:linear-gradient(135deg,rgba(139,92,246,.09),rgba(59,130,246,.05));border:1px solid rgba(139,92,246,.25);border-radius:18px;padding:20px;}

.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.02em;}
.bd-sf{background:rgba(234,88,12,.14);color:var(--sf3);border:1px solid rgba(234,88,12,.28);}
.bd-gr{background:rgba(16,185,129,.12);color:var(--gr4);border:1px solid rgba(16,185,129,.28);}
.bd-bl{background:rgba(59,130,246,.12);color:var(--bl3);border:1px solid rgba(59,130,246,.28);}
.bd-go{background:rgba(245,158,11,.12);color:var(--go3);border:1px solid rgba(245,158,11,.28);}
.bd-rd{background:rgba(239,68,68,.12);color:var(--rd3);border:1px solid rgba(239,68,68,.28);}
.bd-pu{background:rgba(139,92,246,.12);color:var(--pu3);border:1px solid rgba(139,92,246,.28);}

input,select,textarea{background:rgba(255,255,255,.05);border:1px solid var(--bm);color:var(--tp);padding:10px 13px;border-radius:10px;font-family:var(--fb);font-size:14px;width:100%;transition:all .18s;outline:none;}
input:focus,select:focus{border-color:var(--sf4);box-shadow:0 0 0 3px rgba(234,88,12,.13);}
input::placeholder{color:var(--tm);}
select option{background:var(--bg7);}

.progress{height:6px;background:rgba(255,255,255,.07);border-radius:3px;overflow:hidden;}
.pf{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--sf5),var(--sf4),var(--go4));background-size:200% 100%;animation:shimmer 2s infinite;transition:width 1.4s cubic-bezier(.4,0,.2,1);}
.pf-gr{background:linear-gradient(90deg,var(--gr6),var(--gr5),var(--gr4))!important;}
.pf-go{background:linear-gradient(90deg,var(--go5),var(--go4))!important;}

table{width:100%;border-collapse:collapse;}
th{padding:10px 13px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--tm);border-bottom:1px solid var(--bs);}
td{padding:11px 13px;font-size:13px;border-bottom:1px solid rgba(255,255,255,.025);vertical-align:middle;}
tr:hover td{background:rgba(234,88,12,.04);}

.sidebar{width:256px;background:var(--bg9);border-right:1px solid var(--bs);height:100vh;display:flex;flex-direction:column;position:fixed;top:0;left:0;z-index:200;transition:transform .3s cubic-bezier(.34,1.56,.64,1);}
.main{margin-left:256px;min-height:100vh;}
.topbar{padding:13px 26px;display:flex;align-items:center;justify-content:space-between;background:rgba(8,13,24,.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--bs);position:sticky;top:0;z-index:100;}
.nav-item{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:10px;cursor:pointer;transition:all .18s;color:var(--tm);font-weight:500;font-size:13.5px;margin:2px 8px;position:relative;}
.nav-item:hover{background:rgba(234,88,12,.08);color:var(--sf3);}
.nav-item.active{background:linear-gradient(135deg,rgba(234,88,12,.18),rgba(249,115,22,.1));color:var(--sf3);border:1px solid rgba(234,88,12,.28);}
.nav-item.active::before{content:'';position:absolute;left:-8px;top:50%;transform:translateY(-50%);width:3px;height:20px;background:var(--sf4);border-radius:2px;}
.nav-item.mu{color:var(--pu3)!important;}
.nav-item.mu:hover{background:rgba(139,92,246,.08)!important;}
.nav-item.mu.active{background:linear-gradient(135deg,rgba(139,92,246,.18),rgba(59,130,246,.1))!important;border-color:rgba(139,92,246,.3)!important;}
.nav-item.mu.active::before{background:var(--pu5)!important;}
.sc{background:var(--bg8);border:1px solid var(--bs);border-radius:13px;padding:14px 16px;text-align:center;transition:all .22s;}
.sc:hover{border-color:rgba(234,88,12,.25);background:rgba(234,88,12,.04);}
.tricolor{height:4px;background:linear-gradient(90deg,#FF9933 0%,#FF9933 33.3%,#fff 33.3%,#fff 66.6%,#138808 66.6%);}

/* Leaflet dark overrides */
.leaflet-container{background:#08101e!important;font-family:var(--fb)!important;}
.leaflet-tile-pane{filter:brightness(.88) saturate(.75) hue-rotate(5deg);}
.leaflet-popup-content-wrapper{background:rgba(11,17,30,.97)!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:13px!important;color:var(--tp)!important;backdrop-filter:blur(20px);}
.leaflet-popup-tip{background:rgba(11,17,30,.97)!important;}
.leaflet-popup-content{margin:13px 15px!important;font-family:var(--fb)!important;font-size:13px!important;}
.leaflet-control-zoom{border:1px solid var(--bm)!important;border-radius:10px!important;overflow:hidden;}
.leaflet-control-zoom a{background:rgba(11,17,30,.92)!important;color:var(--ts)!important;border-color:var(--bs)!important;}
.leaflet-control-zoom a:hover{background:rgba(234,88,12,.2)!important;color:var(--sf3)!important;}
.leaflet-attribution-flag{display:none!important;}

/* Verification steps */
.vst{display:flex;align-items:center;position:relative;margin-bottom:26px;}
.vst::before{content:'';position:absolute;top:16px;left:16px;right:16px;height:2px;background:var(--bs);z-index:0;}
.vstep{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;z-index:1;}
.vc{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;transition:all .3s;border:2px solid;font-family:var(--fm);}
.vc.done{background:var(--gr5);border-color:var(--gr5);color:#fff;box-shadow:0 0 12px rgba(16,185,129,.45);}
.vc.act{background:var(--sf5);border-color:var(--sf4);color:#fff;box-shadow:0 0 16px rgba(234,88,12,.55);animation:glow 2s ease-in-out infinite;}
.vc.idle{background:var(--bg7);border-color:var(--bm);color:var(--tm);}
.vl{font-size:9px;font-weight:700;text-align:center;color:var(--tm);text-transform:uppercase;letter-spacing:.05em;}
.vstep.done .vl{color:var(--gr4);}
.vstep.act .vl{color:var(--sf3);}
.vline{position:absolute;top:16px;left:16px;height:2px;background:linear-gradient(90deg,var(--gr5),var(--sf5));z-index:0;transition:width .8s cubic-bezier(.4,0,.2,1);}
.td{font-family:var(--fm);font-weight:800;font-size:24px;letter-spacing:4px;}
.tu{animation:timerP 1s ease-in-out infinite;}
.tc{animation:timerP .5s ease-in-out infinite;color:var(--rd3)!important;}
.pz{border:2px dashed rgba(234,88,12,.3);border-radius:13px;padding:32px 18px;text-align:center;cursor:pointer;transition:all .18s;background:rgba(234,88,12,.025);}
.pz:hover{border-color:var(--sf4);background:rgba(234,88,12,.06);}
.qov{position:fixed;inset:0;background:rgba(0,0,0,.84);z-index:700;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(14px);}
.qm{background:var(--bg8);border:1px solid var(--bm);border-radius:22px;padding:30px;text-align:center;animation:fadeUp .3s cubic-bezier(.34,1.56,.64,1);max-width:330px;width:90%;}

/* Route */
.rbi{display:flex;align-items:center;gap:11px;padding:9px 12px;border-radius:10px;background:rgba(255,255,255,.03);border:1px solid var(--bs);margin-bottom:7px;cursor:pointer;transition:all .15s;}
.rbi:hover{background:rgba(59,130,246,.08);border-color:rgba(59,130,246,.3);}
.rbi.inr{background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.35);}
.rbi.crit{border-color:rgba(239,68,68,.32);background:rgba(239,68,68,.06);}

@media(max-width:768px){
  .sidebar{transform:translateX(-100%);}
  .sidebar.open{transform:translateX(0);box-shadow:0 0 60px rgba(0,0,0,.8);}
  .main{margin-left:0;}
  .topbar{padding:10px 13px;}
  .hm{display:none!important;}
  .g2,.g3,.g4{grid-template-columns:1fr!important;}
}
`;

// ─────────────────────────────────────────────────────────────────────────────
// DELHI DATA — 60 bins spread across 20 areas
// ─────────────────────────────────────────────────────────────────────────────
const DELHI_AREAS = [
  {id:"cp", name:"Connaught Place", lat:28.6315,lng:77.2167,ward:"New Delhi"},
  {id:"kb", name:"Karol Bagh",      lat:28.6519,lng:77.1909,ward:"Karol Bagh"},
  {id:"ln", name:"Lajpat Nagar",    lat:28.5677,lng:77.2433,ward:"South Delhi"},
  {id:"hk", name:"Hauz Khas",       lat:28.5431,lng:77.2066,ward:"South Delhi"},
  {id:"ro", name:"Rohini",          lat:28.7326,lng:77.1122,ward:"North West"},
  {id:"dw", name:"Dwarka",          lat:28.5921,lng:77.0460,ward:"South West"},
  {id:"sk", name:"Saket",           lat:28.5244,lng:77.2066,ward:"South Delhi"},
  {id:"np", name:"Nehru Place",     lat:28.5491,lng:77.2519,ward:"South Delhi"},
  {id:"cc", name:"Chandni Chowk",   lat:28.6505,lng:77.2303,ward:"North Delhi"},
  {id:"jk", name:"Janakpuri",       lat:28.6217,lng:77.0824,ward:"West Delhi"},
  {id:"pt", name:"Pitampura",       lat:28.7007,lng:77.1337,ward:"North West"},
  {id:"mv", name:"Mayur Vihar",     lat:28.6068,lng:77.2942,ward:"East Delhi"},
  {id:"vk", name:"Vasant Kunj",     lat:28.5200,lng:77.1584,ward:"South West"},
  {id:"se", name:"South Extension", lat:28.5752,lng:77.2197,ward:"South Delhi"},
  {id:"pv", name:"Preet Vihar",     lat:28.6400,lng:77.2958,ward:"East Delhi"},
  {id:"un", name:"Uttam Nagar",     lat:28.6200,lng:77.0577,ward:"West Delhi"},
  {id:"sh", name:"Shahdara",        lat:28.6733,lng:77.2897,ward:"Shahdara"},
  {id:"lx", name:"Laxmi Nagar",     lat:28.6304,lng:77.2798,ward:"East Delhi"},
  {id:"pn", name:"Patel Nagar",     lat:28.6402,lng:77.1793,ward:"West Delhi"},
  {id:"gt", name:"GTB Nagar",       lat:28.7030,lng:77.2033,ward:"North Delhi"},
];

const DELHI_BINS = [
  {id:1, name:"Rajiv Chowk Gate 7",       area:"Connaught Place", lat:28.6328,lng:77.2197,level:87,type:"Mixed",     ward:"New Delhi",  status:"full"},
  {id:2, name:"Palika Bazaar Entrance",   area:"Connaught Place", lat:28.6308,lng:77.2143,level:45,type:"Recyclable",ward:"New Delhi",  status:"ok"},
  {id:3, name:"CP Inner Circle Park",     area:"Connaught Place", lat:28.6335,lng:77.2162,level:63,type:"Organic",   ward:"New Delhi",  status:"medium"},
  {id:4, name:"Ajmal Khan Rd Crossing",  area:"Karol Bagh",      lat:28.6525,lng:77.1906,level:92,type:"Mixed",     ward:"Karol Bagh", status:"full"},
  {id:5, name:"KB Metro Pillar Gate",    area:"Karol Bagh",      lat:28.6510,lng:77.1920,level:38,type:"Recyclable",ward:"Karol Bagh", status:"ok"},
  {id:6, name:"Tank Road Market",        area:"Karol Bagh",      lat:28.6540,lng:77.1890,level:71,type:"Organic",   ward:"Karol Bagh", status:"medium"},
  {id:7, name:"Chandni Chowk Main Gate", area:"Chandni Chowk",   lat:28.6505,lng:77.2303,level:95,type:"Mixed",     ward:"North Delhi",status:"full"},
  {id:8, name:"Khari Baoli Spice Mkt",  area:"Chandni Chowk",   lat:28.6533,lng:77.2250,level:88,type:"Organic",   ward:"North Delhi",status:"full"},
  {id:9, name:"Fatehpuri Mosque Corner", area:"Chandni Chowk",   lat:28.6519,lng:77.2219,level:55,type:"Recyclable",ward:"North Delhi",status:"medium"},
  {id:10,name:"LN Central Market",       area:"Lajpat Nagar",    lat:28.5677,lng:77.2433,level:76,type:"Mixed",     ward:"South Delhi",status:"medium"},
  {id:11,name:"Ring Road LN Bus Stop",   area:"Lajpat Nagar",    lat:28.5660,lng:77.2460,level:42,type:"Recyclable",ward:"South Delhi",status:"ok"},
  {id:12,name:"LN-3 Park Gate East",     area:"Lajpat Nagar",    lat:28.5694,lng:77.2410,level:18,type:"Organic",   ward:"South Delhi",status:"ok"},
  {id:13,name:"Hauz Khas Village Gate",  area:"Hauz Khas",       lat:28.5431,lng:77.2066,level:34,type:"Recyclable",ward:"South Delhi",status:"ok"},
  {id:14,name:"IIT Delhi Back Gate",     area:"Hauz Khas",       lat:28.5462,lng:77.1924,level:22,type:"Hazardous", ward:"South Delhi",status:"ok"},
  {id:15,name:"Deer Park Entrance",      area:"Hauz Khas",       lat:28.5563,lng:77.2023,level:89,type:"Organic",   ward:"South Delhi",status:"full"},
  {id:16,name:"Rohini Sec-3 Metro Exit", area:"Rohini",          lat:28.7326,lng:77.1122,level:62,type:"Mixed",     ward:"North West", status:"medium"},
  {id:17,name:"Rohini West Market",      area:"Rohini",          lat:28.7350,lng:77.1090,level:83,type:"Recyclable",ward:"North West", status:"full"},
  {id:18,name:"Sec-11 Community Centre", area:"Rohini",          lat:28.7298,lng:77.1155,level:28,type:"Organic",   ward:"North West", status:"ok"},
  {id:19,name:"Dwarka Sec-10 Metro",     area:"Dwarka",          lat:28.5921,lng:77.0460,level:55,type:"Mixed",     ward:"South West", status:"medium"},
  {id:20,name:"Dwarka Sector 6 Park",    area:"Dwarka",          lat:28.5880,lng:77.0508,level:33,type:"Organic",   ward:"South West", status:"ok"},
  {id:21,name:"Dwarka Expressway Stop",  area:"Dwarka",          lat:28.5960,lng:77.0390,level:78,type:"Recyclable",ward:"South West", status:"medium"},
  {id:22,name:"Select City Walk Exit",   area:"Saket",           lat:28.5244,lng:77.2066,level:61,type:"Recyclable",ward:"South Delhi",status:"medium"},
  {id:23,name:"Saket Metro Gate 2",      area:"Saket",           lat:28.5218,lng:77.2088,level:47,type:"Mixed",     ward:"South Delhi",status:"ok"},
  {id:24,name:"PVR Anupam Complex",      area:"Saket",           lat:28.5266,lng:77.2044,level:85,type:"Mixed",     ward:"South Delhi",status:"full"},
  {id:25,name:"Nehru Place IT Hub Gate", area:"Nehru Place",     lat:28.5491,lng:77.2519,level:93,type:"Recyclable",ward:"South Delhi",status:"full"},
  {id:26,name:"Nehru Place Metro Exit",  area:"Nehru Place",     lat:28.5476,lng:77.2535,level:66,type:"Mixed",     ward:"South Delhi",status:"medium"},
  {id:27,name:"Outer Ring Road Stop NP", area:"Nehru Place",     lat:28.5508,lng:77.2490,level:40,type:"Organic",   ward:"South Delhi",status:"ok"},
  {id:28,name:"Janakpuri West Metro",    area:"Janakpuri",       lat:28.6217,lng:77.0824,level:57,type:"Mixed",     ward:"West Delhi", status:"medium"},
  {id:29,name:"District Centre JK",      area:"Janakpuri",       lat:28.6233,lng:77.0796,level:29,type:"Recyclable",ward:"West Delhi", status:"ok"},
  {id:30,name:"JK C-Block Park Gate",    area:"Janakpuri",       lat:28.6198,lng:77.0850,level:74,type:"Organic",   ward:"West Delhi", status:"medium"},
  {id:31,name:"Pitampura TV Tower Road", area:"Pitampura",       lat:28.7007,lng:77.1337,level:48,type:"Mixed",     ward:"North West", status:"ok"},
  {id:32,name:"Netaji Subhash Place Mtr",area:"Pitampura",       lat:28.6980,lng:77.1505,level:81,type:"Recyclable",ward:"North West", status:"full"},
  {id:33,name:"Pitampura D-Block Market",area:"Pitampura",       lat:28.7030,lng:77.1310,level:36,type:"Organic",   ward:"North West", status:"ok"},
  {id:34,name:"Mayur Vihar Ph-1 Metro",  area:"Mayur Vihar",     lat:28.6068,lng:77.2942,level:69,type:"Mixed",     ward:"East Delhi", status:"medium"},
  {id:35,name:"MV Pocket-3 Corner",      area:"Mayur Vihar",     lat:28.6090,lng:77.2910,level:52,type:"Organic",   ward:"East Delhi", status:"medium"},
  {id:36,name:"New Ashok Nagar Market",  area:"Mayur Vihar",     lat:28.6040,lng:77.2975,level:88,type:"Mixed",     ward:"East Delhi", status:"full"},
  {id:37,name:"VK Sector B Market",      area:"Vasant Kunj",     lat:28.5200,lng:77.1584,level:43,type:"Organic",   ward:"South West", status:"ok"},
  {id:38,name:"Ambience Mall Gate",      area:"Vasant Kunj",     lat:28.5178,lng:77.1565,level:67,type:"Recyclable",ward:"South West", status:"medium"},
  {id:39,name:"DLF Promenade Entrance",  area:"Vasant Kunj",     lat:28.5223,lng:77.1599,level:91,type:"Mixed",     ward:"South West", status:"full"},
  {id:40,name:"South Ex Part-1 Market",  area:"South Extension", lat:28.5752,lng:77.2197,level:77,type:"Mixed",     ward:"South Delhi",status:"medium"},
  {id:41,name:"Ring Road SE Bus Stop",   area:"South Extension", lat:28.5733,lng:77.2220,level:55,type:"Recyclable",ward:"South Delhi",status:"medium"},
  {id:42,name:"South Ex Park Corner",    area:"South Extension", lat:28.5770,lng:77.2174,level:31,type:"Organic",   ward:"South Delhi",status:"ok"},
  {id:43,name:"Preet Vihar Metro Gate",  area:"Preet Vihar",     lat:28.6400,lng:77.2958,level:84,type:"Mixed",     ward:"East Delhi", status:"full"},
  {id:44,name:"Vikas Marg V-3 Market",   area:"Preet Vihar",     lat:28.6420,lng:77.2930,level:59,type:"Recyclable",ward:"East Delhi", status:"medium"},
  {id:45,name:"Uttam Nagar East Metro",  area:"Uttam Nagar",     lat:28.6200,lng:77.0577,level:72,type:"Mixed",     ward:"West Delhi", status:"medium"},
  {id:46,name:"UN Main Market Crossing", area:"Uttam Nagar",     lat:28.6218,lng:77.0549,level:90,type:"Mixed",     ward:"West Delhi", status:"full"},
  {id:47,name:"Shahdara Metro Terminal", area:"Shahdara",        lat:28.6733,lng:77.2897,level:66,type:"Mixed",     ward:"Shahdara",   status:"medium"},
  {id:48,name:"Shahdara GPO Crossing",   area:"Shahdara",        lat:28.6755,lng:77.2870,level:45,type:"Recyclable",ward:"Shahdara",   status:"ok"},
  {id:49,name:"Mansarovar Park Gate",    area:"Shahdara",        lat:28.6710,lng:77.2920,level:82,type:"Organic",   ward:"Shahdara",   status:"full"},
  {id:50,name:"Laxmi Nagar Metro Exit",  area:"Laxmi Nagar",     lat:28.6304,lng:77.2798,level:79,type:"Mixed",     ward:"East Delhi", status:"medium"},
  {id:51,name:"Vikas Marg LN Chowk",     area:"Laxmi Nagar",     lat:28.6325,lng:77.2775,level:94,type:"Mixed",     ward:"East Delhi", status:"full"},
  {id:52,name:"Krishna Nagar Market",    area:"Laxmi Nagar",     lat:28.6280,lng:77.2820,level:37,type:"Recyclable",ward:"East Delhi", status:"ok"},
  {id:53,name:"Patel Nagar Metro Gate",  area:"Patel Nagar",     lat:28.6402,lng:77.1793,level:58,type:"Mixed",     ward:"West Delhi", status:"medium"},
  {id:54,name:"Shadipur Colony Market",  area:"Patel Nagar",     lat:28.6425,lng:77.1770,level:44,type:"Recyclable",ward:"West Delhi", status:"ok"},
  {id:55,name:"GTB Nagar Metro Exit",    area:"GTB Nagar",       lat:28.7030,lng:77.2033,level:71,type:"Mixed",     ward:"North Delhi",status:"medium"},
  {id:56,name:"Delhi Univ North Gate",   area:"GTB Nagar",       lat:28.7050,lng:77.2008,level:26,type:"Recyclable",ward:"North Delhi",status:"ok"},
  {id:57,name:"Model Town Market",       area:"GTB Nagar",       lat:28.7010,lng:77.2060,level:86,type:"Organic",   ward:"North Delhi",status:"full"},
  {id:58,name:"ITO Crossing Red Light",  area:"Connaught Place", lat:28.6280,lng:77.2408,level:96,type:"Mixed",     ward:"New Delhi",  status:"full"},
  {id:59,name:"AIIMS Gate South Entry",  area:"Hauz Khas",       lat:28.5672,lng:77.2099,level:41,type:"Hazardous", ward:"South Delhi",status:"ok"},
  {id:60,name:"Red Fort North Parking",  area:"Chandni Chowk",   lat:28.6562,lng:77.2410,level:88,type:"Mixed",     ward:"North Delhi",status:"full"},
];

const WASTE_META = {
  biodegradable:{color:"#10B981",label:"Biodegradable",bin:"Green Bin 🟢",icon:"🍃",pts:12},
  recyclable:   {color:"#3B82F6",label:"Recyclable",   bin:"Blue Bin 🔵", icon:"♻️",pts:10},
  hazardous:    {color:"#F59E0B",label:"Hazardous",    bin:"Red Bin 🔴",  icon:"⚠️",pts:5},
  residual:     {color:"#6B7280",label:"Residual",     bin:"Black Bin ⬛",icon:"🗑️",pts:3},
};

const PERKS = [
  {id:1,icon:"⚡",title:"BSES Bill Discount",   desc:"5% off electricity",  pts:500},
  {id:2,icon:"🚌",title:"DTC Bus Pass Credit",  desc:"₹50 transit credit",  pts:300},
  {id:3,icon:"🛒",title:"Ration Shop Bonus",    desc:"₹30 at PDS outlet",   pts:200},
  {id:4,icon:"🔥",title:"LPG Voucher Delhi",    desc:"₹100 subsidy",        pts:800},
  {id:5,icon:"🌳",title:"Park Entry Free",      desc:"Monthly NDMC pass",   pts:150},
  {id:6,icon:"🏛️",title:"Property Tax Rebate", desc:"0.5% MCD rebate",     pts:2000},
];

// ─────────────────────────────────────────────────────────────────────────────
// UTILITIES
// ─────────────────────────────────────────────────────────────────────────────
const haversine = (la1,lo1,la2,lo2) => {
  const R=6371,dLa=(la2-la1)*Math.PI/180,dLo=(lo2-lo1)*Math.PI/180;
  const a=Math.sin(dLa/2)**2+Math.cos(la1*Math.PI/180)*Math.cos(la2*Math.PI/180)*Math.sin(dLo/2)**2;
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
};
const nearbyBins   = (lat,lng,n=6) => [...DELHI_BINS].map(b=>({...b,dist:haversine(lat,lng,b.lat,b.lng)})).sort((a,b)=>a.dist-b.dist).slice(0,n);
const routeDist    = (bins) => { let t=0; for(let i=0;i<bins.length-1;i++) t+=haversine(bins[i].lat,bins[i].lng,bins[i+1].lat,bins[i+1].lng); return t; };
const genToken     = () => Math.random().toString(36).substring(2,8).toUpperCase();
const genId        = () => `WL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
const fmtTime      = (s) => `${Math.floor(s/60).toString().padStart(2,"0")}:${(s%60).toString().padStart(2,"0")}`;
const binColor     = (lvl) => lvl>80?"#EF4444":lvl>55?"#F59E0B":"#10B981";

// ─────────────────────────────────────────────────────────────────────────────
// AI CLASSIFY
// ─────────────────────────────────────────────────────────────────────────────
const classifyWaste = async (b64,mime="image/jpeg") => {
  const r = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
    model:"claude-sonnet-4-20250514",max_tokens:700,
    messages:[{role:"user",content:[
      {type:"image",source:{type:"base64",media_type:mime,data:b64}},
      {type:"text",text:`WasteLoop Delhi waste classifier. Respond ONLY with valid JSON no markdown:
{"item":"waste item","category":"biodegradable|recyclable|hazardous|residual","confidence":85,"bin":"correct bin","tip":"Delhi disposal tip","impact":"env note","points":10,"material":"material","swachh_bharat":"contribution"}`}
    ]}]
  })});
  if(!r.ok) throw new Error(`API ${r.status}`);
  const d=await r.json();
  const t=d.content.map(c=>c.text||"").join("").trim().replace(/^```json\s*/i,"").replace(/```\s*$/i,"").trim();
  return JSON.parse(t);
};

// ─────────────────────────────────────────────────────────────────────────────
// LEAFLET MAP
// ─────────────────────────────────────────────────────────────────────────────
const LeafletMap = ({bins=DELHI_BINS,center=[28.6139,77.2090],zoom=11,height=440,routeBins=[],showHotspots=false,flyTo=null,onBinClick=null,highlightId=null}) => {
  const cid   = useRef(`map-${Math.random().toString(36).slice(2,8)}`);
  const mapR  = useRef(null);
  const mklR  = useRef(null);
  const rtlR  = useRef(null);
  const [rdy, setRdy] = useState(false);

  useEffect(()=>{
    let live=true;
    const load=()=>new Promise(res=>{
      if(window.L){res();return;}
      if(!document.getElementById("lf-css")){
        const l=document.createElement("link");l.id="lf-css";l.rel="stylesheet";
        l.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";document.head.appendChild(l);
      }
      const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      s.onload=res;s.onerror=res;document.head.appendChild(s);
    });
    load().then(()=>{
      if(!live||!window.L) return;
      const el=document.getElementById(cid.current);
      if(!el||mapR.current) return;
      const L=window.L;
      const map=L.map(el,{center,zoom,zoomControl:true,attributionControl:false});
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{maxZoom:19}).addTo(map);
      L.control.attribution({prefix:"© CartoDB"}).addTo(map);
      mapR.current=map; mklR.current=L.layerGroup().addTo(map); rtlR.current=L.layerGroup().addTo(map);
      if(live) setRdy(true);
    });
    return ()=>{ live=false; if(mapR.current){mapR.current.remove();mapR.current=null;} };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  useEffect(()=>{ if(rdy&&flyTo&&mapR.current) mapR.current.flyTo([flyTo.lat,flyTo.lng],14,{duration:1.3}); },[rdy,flyTo]);

  useEffect(()=>{
    if(!rdy||!mapR.current||!window.L) return;
    const L=window.L;
    mklR.current.clearLayers(); rtlR.current.clearLayers();

    bins.forEach(bin=>{
      const col=binColor(bin.level), inR=routeBins.some(r=>r.id===bin.id), isHL=bin.id===highlightId;
      const sz=isHL?22:inR?17:11;
      const icon=L.divIcon({
        html:`<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${col};border:${isHL||inR?3:2}px solid ${isHL?"white":inR?"#93C5FD":"rgba(0,0,0,.5)"};box-shadow:0 0 ${bin.level>80?16:7}px ${col}88;transition:all .2s"></div>`,
        className:"",iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]
      });
      const m=L.marker([bin.lat,bin.lng],{icon}).addTo(mklR.current);
      m.bindPopup(`<div style="min-width:185px"><div style="font-weight:800;font-size:13px;margin-bottom:2px">${bin.name}</div><div style="font-size:11px;color:#94A3B8;margin-bottom:6px">${bin.area} · ${bin.type} · ${bin.ward}</div><div style="display:flex;gap:7px;align-items:center"><div style="flex:1;height:5px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden"><div style="height:100%;width:${bin.level}%;background:${col}"></div></div><span style="color:${col};font-weight:800;font-size:12px">${bin.level}%</span></div></div>`);
      if(onBinClick) m.on("click",()=>onBinClick(bin));
      if(showHotspots&&bin.level>65) L.circle([bin.lat,bin.lng],{radius:bin.level*15,fillColor:col,fillOpacity:bin.level>80?.16:.07,color:col,weight:1,opacity:.35}).addTo(mklR.current);
    });

    if(routeBins.length>1){
      L.polyline(routeBins.map(b=>[b.lat,b.lng]),{color:"#3B82F6",weight:3,dashArray:"8 5",opacity:.9}).addTo(rtlR.current);
      routeBins.forEach((bin,i)=>{
        const ni=L.divIcon({html:`<div style="width:24px;height:24px;border-radius:50%;background:#1D4ED8;color:white;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:10px;border:2px solid #93C5FD;font-family:monospace">${i+1}</div>`,className:"",iconSize:[24,24],iconAnchor:[12,12]});
        L.marker([bin.lat,bin.lng],{icon:ni,zIndexOffset:1000}).addTo(rtlR.current);
      });
    }
  },[rdy,bins,routeBins,showHotspots,highlightId,onBinClick]);

  return (
    <div style={{position:"relative",borderRadius:14,overflow:"hidden",border:"1px solid var(--bs)"}}>
      <div id={cid.current} style={{height,width:"100%",background:"#08101e"}}/>
      {!rdy&&<div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#08101e"}}>
        <div style={{width:34,height:34,border:"3px solid var(--sf4)",borderTopColor:"transparent",borderRadius:"50%",animation:"spin .8s linear infinite",marginBottom:10}}/>
        <div style={{fontSize:12,color:"var(--tm)"}}>Loading Delhi map…</div>
      </div>}
      <div style={{position:"absolute",top:10,left:10,zIndex:400,display:"flex",gap:8,flexWrap:"wrap",pointerEvents:"none"}}>
        {[["#EF4444","Critical (>80%)"],["#F59E0B","Medium (55-80%)"],["#10B981","Normal (<55%)"]].map(([c,l])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:5,padding:"4px 9px",background:"rgba(8,13,24,.85)",borderRadius:7,backdropFilter:"blur(10px)"}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:c,boxShadow:`0 0 5px ${c}`}}/><span style={{fontSize:10,color:"#94A3B8"}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// LOCATION MODAL
// ─────────────────────────────────────────────────────────────────────────────
const LocationModal = ({onConfirm}) => {
  const [mode,   setMode]   = useState("area");
  const [sel,    setSel]    = useState(DELHI_AREAS[0]);
  const [search, setSearch] = useState("");
  const [gps,    setGps]    = useState("idle");

  const filtered = DELHI_AREAS.filter(a=>a.name.toLowerCase().includes(search.toLowerCase()));

  const doGPS = () => {
    setMode("gps"); setGps("loading");
    if(!navigator.geolocation){setGps("error");setMode("area");return;}
    navigator.geolocation.getCurrentPosition(
      pos=>{
        const {latitude:lat,longitude:lng}=pos.coords;
        const nearest=[...DELHI_AREAS].sort((a,b)=>haversine(lat,lng,a.lat,a.lng)-haversine(lat,lng,b.lat,b.lng))[0];
        setSel({...nearest,gpsLat:lat,gpsLng:lng});
        setGps("done");
      },
      ()=>{setGps("error");setMode("area");},
      {timeout:8000}
    );
  };

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:800,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(16px)"}}>
      <div style={{background:"var(--bg8)",border:"1px solid var(--bm)",borderRadius:22,padding:34,width:"100%",maxWidth:450,animation:"fadeUp .35s cubic-bezier(.34,1.56,.64,1)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:"linear-gradient(90deg,#FF9933,#fff,#138808)"}}/>
        <div style={{textAlign:"center",marginBottom:26}}>
          <div style={{fontSize:44,marginBottom:10}}>📍</div>
          <h2 style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:20,letterSpacing:-.4,marginBottom:5}}>Where are you in Delhi?</h2>
          <p style={{fontSize:13,color:"var(--tm)"}}>We'll show the nearest bins on the live map</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}}>
          <div onClick={()=>setMode("area")} style={{padding:"13px",borderRadius:12,textAlign:"center",cursor:"pointer",border:"1px solid",transition:"all .18s",borderColor:mode==="area"?"var(--sf4)":"var(--bs)",background:mode==="area"?"rgba(234,88,12,.12)":"rgba(255,255,255,.03)"}}>
            <div style={{fontSize:24,marginBottom:4}}>🗺️</div>
            <div style={{fontWeight:700,fontSize:13,color:mode==="area"?"var(--sf3)":"var(--tm)"}}>Pick Area</div>
            <div style={{fontSize:10,color:"var(--tm)"}}>Choose from list</div>
          </div>
          <div onClick={doGPS} style={{padding:"13px",borderRadius:12,textAlign:"center",cursor:"pointer",border:"1px solid",transition:"all .18s",borderColor:mode==="gps"?"var(--gr5)":"var(--bs)",background:mode==="gps"?"rgba(16,185,129,.12)":"rgba(255,255,255,.03)"}}>
            {gps==="loading"
              ? <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7}}><div style={{width:24,height:24,border:"2px solid var(--gr4)",borderTopColor:"transparent",borderRadius:"50%",animation:"spin .7s linear infinite"}}/><div style={{fontWeight:700,fontSize:12,color:"var(--gr4)"}}>Detecting…</div></div>
              : <><div style={{fontSize:24,marginBottom:4}}>🛰️</div><div style={{fontWeight:700,fontSize:13,color:mode==="gps"?"var(--gr4)":"var(--tm)"}}>Use GPS</div><div style={{fontSize:10,color:"var(--tm)"}}>Auto-detect</div></>
            }
          </div>
        </div>

        {gps==="done"&&mode==="gps"&&(
          <div style={{background:"rgba(16,185,129,.08)",border:"1px solid rgba(16,185,129,.25)",borderRadius:11,padding:"11px 14px",marginBottom:14,display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:20}}>✅</span>
            <div><div style={{fontWeight:700,color:"var(--gr4)",fontSize:13}}>GPS Located!</div><div style={{fontSize:12,color:"var(--tm)"}}>Nearest area: <strong>{sel.name}</strong></div></div>
          </div>
        )}
        {gps==="error"&&<div style={{background:"rgba(239,68,68,.07)",border:"1px solid rgba(239,68,68,.22)",borderRadius:11,padding:"9px 12px",marginBottom:14,fontSize:12,color:"var(--rd3)"}}>⚠️ GPS unavailable — please pick an area manually.</div>}

        {mode==="area"&&(
          <>
            <input placeholder="Search Delhi area…" value={search} onChange={e=>setSearch(e.target.value)} style={{marginBottom:9}}/>
            <div style={{maxHeight:196,overflowY:"auto",display:"flex",flexDirection:"column",gap:5,marginBottom:14}}>
              {filtered.map(a=>(
                <div key={a.id} onClick={()=>setSel(a)} style={{padding:"9px 13px",borderRadius:10,cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",border:"1px solid",transition:"all .15s",borderColor:sel.id===a.id?"var(--sf4)":"var(--bs)",background:sel.id===a.id?"rgba(234,88,12,.1)":"rgba(255,255,255,.02)"}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:13,color:sel.id===a.id?"var(--sf3)":"var(--tp)"}}>{a.name}</div>
                    <div style={{fontSize:10,color:"var(--tm)"}}>{a.ward} Ward</div>
                  </div>
                  {sel.id===a.id&&<span style={{color:"var(--sf4)",fontSize:16}}>✓</span>}
                </div>
              ))}
            </div>
          </>
        )}

        <button className="btn btn-sf btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={()=>onConfirm(sel)}>
          📍 Find Bins Near {sel.name} →
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MOCK QR
// ─────────────────────────────────────────────────────────────────────────────
const MockQR = ({value="WL",size=160}) => {
  const cells=21;
  let seed=value.split("").reduce((a,c,i)=>a+c.charCodeAt(0)*(i*7+3),42);
  const rng=()=>{seed=(seed*1664525+1013904223)&0xffffffff;return(seed>>>0)/0xffffffff;};
  const g=Array.from({length:cells},()=>Array.from({length:cells},()=>rng()>0.48));
  const fp=(r,c)=>{for(let i=0;i<7;i++)for(let j=0;j<7;j++)g[r+i][c+j]=(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));};
  fp(0,0);fp(0,cells-7);fp(cells-7,0);
  for(let i=8;i<cells-8;i++){g[6][i]=i%2===0;g[i][6]=i%2===0;}
  return (
    <div style={{background:"white",padding:10,borderRadius:10,display:"inline-block",boxShadow:"0 4px 16px rgba(0,0,0,.35)"}}>
      <svg width={size} height={size} viewBox={`0 0 ${cells} ${cells}`}>
        <rect width={cells} height={cells} fill="white"/>
        {g.map((row,i)=>row.map((cell,j)=>cell?<rect key={`${i}-${j}`} x={j} y={i} width={1} height={1} fill="#0F172A"/>:null))}
      </svg>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const Confetti = ({on}) => !on?null:<div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9999}}>{Array.from({length:55},(_,i)=>({id:i,left:Math.random()*100,delay:Math.random()*2,color:["#FF6B00","#10B981","#3B82F6","#F59E0B","#EC4899","#8B5CF6"][i%6],sz:6+Math.random()*10,rot:Math.random()*360,sh:Math.random()>.5?"50%":"2px"})).map(p=><div key={p.id} style={{position:"absolute",left:`${p.left}%`,top:"-20px",width:p.sz,height:p.sz,background:p.color,borderRadius:p.sh,transform:`rotate(${p.rot}deg)`,animation:`confetti ${2+Math.random()}s ${p.delay}s ease-in forwards`}}/>)}</div>;

const Chakra = ({size=400,op=0.04}) => {
  const sp=Array.from({length:24},(_,i)=>{const a=(i/24)*360,r=(a*Math.PI)/180;return{x1:100+30*Math.cos(r),y1:100+30*Math.sin(r),x2:100+85*Math.cos(r),y2:100+85*Math.sin(r)};});
  return <svg width={size} height={size} viewBox="0 0 200 200" style={{opacity:op,pointerEvents:"none"}}><circle cx="100" cy="100" r="90" fill="none" stroke="#3B82F6" strokeWidth="2.5"/><circle cx="100" cy="100" r="30" fill="none" stroke="#3B82F6" strokeWidth="2.5"/>{sp.map((s,i)=><line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#3B82F6" strokeWidth="1.5"/>)}<circle cx="100" cy="100" r="6" fill="#3B82F6"/></svg>;
};

const CP = ({v,sz=78,sw=7,c="#EA580C",children}) => {
  const r=(sz-sw)/2,ci=2*Math.PI*r;
  return <div style={{position:"relative",width:sz,height:sz,display:"inline-flex",alignItems:"center",justifyContent:"center"}}><svg width={sz} height={sz} style={{position:"absolute",transform:"rotate(-90deg)"}}><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={sw}/><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={ci} strokeDashoffset={ci-(v/100)*ci} strokeLinecap="round" style={{transition:"stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1)"}}/></svg><div style={{position:"relative",zIndex:1,textAlign:"center"}}>{children}</div></div>;
};

const AN = ({v,sx="",dur=1400}) => {
  const [d,setD]=useState(0);
  const t=parseFloat(String(v).replace(/[^0-9.]/g,""))||0;
  useEffect(()=>{let st=null;const step=ts=>{if(!st)st=ts;const p=Math.min((ts-st)/dur,1),e=1-Math.pow(1-p,4);setD(Math.floor(e*t));if(p<1)requestAnimationFrame(step);else setD(t);};requestAnimationFrame(step);},[t,dur]);
  return <span>{d.toLocaleString("en-IN")}{sx}</span>;
};

const Spark = ({data,c="#EA580C",h=42}) => {
  const mx=Math.max(...data),mn=Math.min(...data);
  const pts=data.map((v,i)=>`${(i/(data.length-1))*100},${h-((v-mn)/(mx-mn+.001))*h}`).join(" ");
  const id=`sg${c.replace(/[^a-zA-Z0-9]/g,"")}`;
  return <svg width="100%" height={h} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none"><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} stopOpacity=".3"/><stop offset="100%" stopColor={c} stopOpacity="0"/></linearGradient></defs><polygon points={`0,${h} ${pts} 100,${h}`} fill={`url(#${id})`}/><polyline points={pts} fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
};

// ─────────────────────────────────────────────────────────────────────────────
// ROUTE ASSIGNER — Garbage Picker Window
// ─────────────────────────────────────────────────────────────────────────────
const RouteAssigner = ({userArea,onBack}) => {
  const [route,    setRoute]    = useState([]);
  const [filter,   setFilter]   = useState("all");
  const [areaF,    setAreaF]    = useState("all");
  const [started,  setStarted]  = useState(false);
  const [flyTo,    setFlyTo]    = useState(userArea||null);
  const [hoverId,  setHoverId]  = useState(null);

  const areas  = useMemo(()=>[...new Set(DELHI_BINS.map(b=>b.area))].sort(),[]);
  const shown  = useMemo(()=>{
    let b=[...DELHI_BINS].sort((a,x)=>x.level-a.level);
    if(filter==="crit") b=b.filter(x=>x.level>80);
    if(filter==="med")  b=b.filter(x=>x.level>50&&x.level<=80);
    if(areaF!=="all")   b=b.filter(x=>x.area===areaF);
    return b;
  },[filter,areaF]);

  const addBin = (bin) => { if(route.find(r=>r.id===bin.id)) return; setRoute(r=>[...r,bin]); setFlyTo({lat:bin.lat,lng:bin.lng}); };
  const remBin = (id)  => setRoute(r=>r.filter(b=>b.id!==id));
  const optimize = () => {
    if(route.length<2) return;
    const opt=[route[0]],rem=[...route.slice(1)];
    while(rem.length){const cur=opt[opt.length-1];let ni=0,nd=Infinity;rem.forEach((b,i)=>{const d=haversine(cur.lat,cur.lng,b.lat,b.lng);if(d<nd){nd=d;ni=i;}});opt.push(rem.splice(ni,1)[0]);}
    setRoute(opt);
  };

  const dist   = route.length>1 ? routeDist(route).toFixed(1) : 0;
  const estMin = route.length>1 ? Math.round(parseFloat(dist)/25*60+route.length*4) : 0;

  return (
    <div style={{paddingBottom:48}}>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:22}}>
        <button className="btn btn-gh btn-sm" onClick={onBack}>← Back</button>
        <div style={{flex:1}}>
          <h1 style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:800,letterSpacing:-.5,marginBottom:2}}>Route Planner</h1>
          <p style={{fontSize:12,color:"var(--tm)"}}>Click bins to build a collection route · Numbers show pickup order</p>
        </div>
        <span className="badge bd-bl" style={{padding:"7px 14px",fontSize:12}}>🚛 Garbage Picker</span>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"290px 1fr",gap:18,marginBottom:18}}>
        {/* LEFT PANEL */}
        <div style={{display:"flex",flexDirection:"column",gap:10,minWidth:0}}>
          <div className="card" style={{padding:14}}>
            <div style={{fontSize:10,fontWeight:700,color:"var(--tm)",textTransform:"uppercase",letterSpacing:1,marginBottom:9}}>Filter Bins</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:9}}>
              {[["all","All"],["crit","🔴 Critical"],["med","🟡 Medium"]].map(([v,l])=>(
                <button key={v} className={`btn btn-sm ${filter===v?"btn-sf":"btn-gh"}`} style={{padding:"5px 10px",fontSize:11}} onClick={()=>setFilter(v)}>{l}</button>
              ))}
            </div>
            <select value={areaF} onChange={e=>setAreaF(e.target.value)} style={{fontSize:12,padding:"6px 10px"}}>
              <option value="all">All Delhi Areas</option>
              {areas.map(a=><option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div style={{flex:1,overflowY:"auto",maxHeight:330,display:"flex",flexDirection:"column",gap:5}}>
            {shown.slice(0,30).map(bin=>{
              const col=binColor(bin.level), inR=!!route.find(r=>r.id===bin.id);
              return (
                <div key={bin.id}
                  className={`rbi ${inR?"inr":""} ${bin.level>80?"crit":""}`}
                  onClick={()=>inR?remBin(bin.id):addBin(bin)}
                  onMouseEnter={()=>{setHoverId(bin.id);setFlyTo({lat:bin.lat,lng:bin.lng});}}
                  onMouseLeave={()=>setHoverId(null)}
                >
                  <div style={{width:9,height:9,borderRadius:"50%",background:col,flexShrink:0,boxShadow:`0 0 5px ${col}80`}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:11,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{bin.name}</div>
                    <div style={{fontSize:10,color:"var(--tm)"}}>{bin.area} · <span style={{color:col,fontWeight:700}}>{bin.level}%</span></div>
                  </div>
                  {inR
                    ? <div style={{width:20,height:20,borderRadius:"50%",background:"var(--bl7)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--fm)",fontWeight:800,fontSize:10,flexShrink:0}}>{route.findIndex(r=>r.id===bin.id)+1}</div>
                    : <span style={{color:"var(--tm)",fontSize:15,flexShrink:0}}>+</span>
                  }
                </div>
              );
            })}
          </div>
        </div>

        {/* MAP */}
        <LeafletMap bins={shown} routeBins={route} height={390} zoom={11} flyTo={flyTo} highlightId={hoverId} onBinClick={b=>route.find(r=>r.id===b.id)?remBin(b.id):addBin(b)}/>
      </div>

      {/* Route summary */}
      <div style={{background:route.length>0?"linear-gradient(135deg,rgba(29,78,216,.14),rgba(59,130,246,.07))":"var(--bg8)",border:`1px solid ${route.length>0?"rgba(59,130,246,.32)":"var(--bs)"}`,borderRadius:16,padding:"16px 20px",display:"flex",alignItems:"center",gap:22,flexWrap:"wrap"}}>
        <div style={{flex:1}}>
          <div style={{fontFamily:"var(--fd)",fontSize:15,fontWeight:800,marginBottom:3}}>
            {route.length===0?"No bins selected — click bins above to build your route":`Route: ${route.length} stop${route.length>1?"s":""}${route.length>1?` · ${dist} km · ~${estMin} min`:""}`}
          </div>
          {route.length>0&&<div style={{fontSize:11,color:"var(--tm)",display:"flex",gap:10,flexWrap:"wrap"}}>{route.map((b,i)=><span key={b.id}><span style={{color:"var(--bl3)",fontWeight:700}}>{i+1}.</span> {b.name}</span>)}</div>}
        </div>
        <div style={{display:"flex",gap:9,flexWrap:"wrap"}}>
          {route.length>1&&<button className="btn btn-gh btn-sm" onClick={optimize}>⚡ Optimize</button>}
          {route.length>0&&<button className="btn btn-dn btn-sm" onClick={()=>setRoute([])}>✕ Clear</button>}
          {!started&&route.length>0&&<button className="btn btn-gr" style={{padding:"9px 20px",fontSize:13}} onClick={()=>setStarted(true)}>🚛 Start Collection Route</button>}
          {started&&<div style={{display:"flex",alignItems:"center",gap:7,padding:"8px 14px",background:"rgba(16,185,129,.12)",border:"1px solid rgba(16,185,129,.3)",borderRadius:10}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:"var(--gr4)",animation:"pulse 1.5s infinite"}}/><span style={{fontWeight:700,fontSize:13,color:"var(--gr4)"}}>Route Active · En Route</span>
          </div>}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MUNICIPALITY DASHBOARD — Hotspot Command
// ─────────────────────────────────────────────────────────────────────────────
const MuniDashboard = ({userArea}) => {
  const [mapMode, setMapMode] = useState("hotspot");
  const [selWard, setSelWard] = useState("all");
  const [flyTo,   setFlyTo]   = useState(userArea||null);

  const wards = useMemo(()=>[...new Set(DELHI_BINS.map(b=>b.ward))].sort(),[]);
  const critBins = DELHI_BINS.filter(b=>b.level>80);
  const medBins  = DELHI_BINS.filter(b=>b.level>55&&b.level<=80);
  const okBins   = DELHI_BINS.filter(b=>b.level<=55);
  const shown    = selWard==="all"?DELHI_BINS:DELHI_BINS.filter(b=>b.ward===selWard);

  const hotspots = useMemo(()=>{
    const zones=[]; const used=new Set();
    critBins.forEach(bin=>{
      if(used.has(bin.id)) return;
      const cl=critBins.filter(b=>!used.has(b.id)&&haversine(bin.lat,bin.lng,b.lat,b.lng)<1.8);
      cl.forEach(b=>used.add(b.id));
      zones.push({bins:cl,lat:cl.reduce((s,b)=>s+b.lat,0)/cl.length,lng:cl.reduce((s,b)=>s+b.lng,0)/cl.length,severity:cl.length>=3?"🔴 High Risk":cl.length>=2?"🟡 Elevated":"⚠️ Watch"});
    });
    return zones;
  },[critBins]);

  const wardStats = wards.map(w=>{
    const wb=DELHI_BINS.filter(b=>b.ward===w);
    return {ward:w,total:wb.length,critical:wb.filter(b=>b.level>80).length,avg:Math.round(wb.reduce((s,b)=>s+b.level,0)/wb.length)};
  }).sort((a,b)=>b.critical-a.critical);

  return (
    <div style={{paddingBottom:48}}>
      <div style={{background:"linear-gradient(135deg,rgba(139,92,246,.12),rgba(59,130,246,.07))",border:"1px solid rgba(139,92,246,.25)",borderRadius:20,padding:22,marginBottom:22,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-18,top:-18,opacity:.05}}><Chakra size={240} op={1}/></div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",position:"relative",zIndex:2,flexWrap:"wrap",gap:14}}>
          <div>
            <div style={{fontFamily:"var(--fd)",fontSize:10,color:"var(--pu3)",letterSpacing:2,textTransform:"uppercase",marginBottom:5}}>🏛️ Municipality Command Centre · Delhi</div>
            <h1 style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:900,letterSpacing:-.5,marginBottom:9}}>Waste Hotspot Intelligence</h1>
            <div style={{display:"flex",gap:9,flexWrap:"wrap"}}>
              <span className="badge bd-rd">🔴 {critBins.length} Critical</span>
              <span className="badge bd-go">🟡 {medBins.length} Medium</span>
              <span className="badge bd-gr">🟢 {okBins.length} Normal</span>
              <span className="badge bd-pu">🏛️ {wards.length} Wards</span>
              <span className="badge bd-bl">📡 {DELHI_BINS.length} Bins Live</span>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:7,padding:"8px 14px",background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.28)",borderRadius:10}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:"var(--rd5)",animation:"pulse 1s infinite"}}/><span style={{fontSize:12,color:"var(--rd3)",fontWeight:700}}>LIVE ALERTS</span>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13,marginBottom:20}} className="g4">
        {[
          {v:DELHI_BINS.length,l:"Total IoT Bins",    icon:"📡",c:"var(--bl3)",  sp:[40,45,50,55,58,60]},
          {v:critBins.length,  l:"Critical Now",      icon:"🚨",c:"var(--rd3)",  sp:[5,8,10,9,12,critBins.length]},
          {v:Math.round(DELHI_BINS.reduce((s,b)=>s+b.level,0)/DELHI_BINS.length),l:"Avg City Fill %",icon:"📊",c:"var(--go3)",sp:[55,60,58,65,62,68]},
          {v:hotspots.length,  l:"Hotspot Zones",     icon:"🔥",c:"var(--sf3)",  sp:[2,3,4,3,5,hotspots.length]},
        ].map((s,i)=>(
          <div key={i} className="sc" style={{padding:"14px 14px 11px"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}><span style={{fontSize:18}}>{s.icon}</span><div style={{width:52,height:24}}><Spark data={s.sp} c={s.c} h={24}/></div></div>
            <div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:20,color:s.c}}><AN v={s.v}/></div>
            <div style={{fontSize:11,color:"var(--tm)",marginTop:3}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div style={{display:"flex",gap:9,marginBottom:13,alignItems:"center",flexWrap:"wrap"}}>
        {[["hotspot","🔥 Hotspot View"],["bins","📍 All Bins"],["wards","🏘️ Ward View"]].map(([v,l])=>(
          <button key={v} className={`btn btn-sm ${mapMode===v?"btn-sf":"btn-gh"}`} onClick={()=>setMapMode(v)}>{l}</button>
        ))}
        <select value={selWard} onChange={e=>{setSelWard(e.target.value);if(e.target.value!=="all"){const a=DELHI_AREAS.find(x=>x.ward===e.target.value);if(a)setFlyTo(a);}}} style={{width:"auto",padding:"6px 11px",fontSize:12}}>
          <option value="all">All Wards</option>
          {wards.map(w=><option key={w} value={w}>{w}</option>)}
        </select>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 310px",gap:18,marginBottom:20}}>
        {/* MAP */}
        <LeafletMap bins={shown} showHotspots={mapMode==="hotspot"} height={450} zoom={11} flyTo={flyTo} onBinClick={b=>setFlyTo({lat:b.lat,lng:b.lng})}/>

        {/* SIDE PANEL */}
        <div style={{overflowY:"auto",maxHeight:450,display:"flex",flexDirection:"column",gap:10}}>
          {mapMode==="hotspot"&&(
            <>
              <div style={{fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:1,color:"var(--tm)"}}>🔥 Hotspot Zones ({hotspots.length})</div>
              {hotspots.map((z,i)=>(
                <div key={i} className="card-er" style={{padding:"12px 13px",cursor:"pointer",transition:"all .18s"}} onClick={()=>setFlyTo({lat:z.lat,lng:z.lng})} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                    <span style={{fontSize:12,fontWeight:800}}>{z.severity}</span>
                    <span className="badge bd-rd" style={{fontSize:9}}>{z.bins.length} bins</span>
                  </div>
                  {z.bins.slice(0,2).map(b=><div key={b.id} style={{fontSize:11,color:"var(--tm)",marginBottom:2}}>{b.name} · <span style={{color:"var(--rd3)",fontWeight:700}}>{b.level}%</span></div>)}
                  {z.bins.length>2&&<div style={{fontSize:10,color:"var(--tm)"}}>+{z.bins.length-2} more bins</div>}
                </div>
              ))}
              {hotspots.length===0&&<div style={{fontSize:12,color:"var(--tm)",textAlign:"center",padding:20}}>No clusters detected</div>}
            </>
          )}
          {(mapMode==="bins"||mapMode==="wards")&&(
            <>
              <div style={{fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:1,color:"var(--tm)"}}>Ward Status</div>
              {wardStats.map(ws=>(
                <div key={ws.ward} className="card" style={{padding:"12px 13px",cursor:"pointer"}} onClick={()=>{const a=DELHI_AREAS.find(x=>x.ward===ws.ward);if(a)setFlyTo(a);}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                    <div style={{fontWeight:700,fontSize:13}}>{ws.ward}</div>
                    {ws.critical>0&&<span className="badge bd-rd" style={{fontSize:9}}>🚨 {ws.critical}</span>}
                  </div>
                  <div style={{marginBottom:5}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:"var(--tm)",marginBottom:3}}>
                      <span>Avg fill</span>
                      <span style={{fontFamily:"var(--fm)",fontWeight:700,color:ws.avg>75?"var(--rd3)":ws.avg>50?"var(--go3)":"var(--gr4)"}}>{ws.avg}%</span>
                    </div>
                    <div className="progress"><div className="pf" style={{width:`${ws.avg}%`,background:ws.avg>75?"#EF4444":ws.avg>50?"#F59E0B":"#10B981"}}/></div>
                  </div>
                  <div style={{fontSize:10,color:"var(--tm)"}}>{ws.total} bins</div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Critical alerts table */}
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:700}}>🚨 Critical Bin Alerts — Action Required</h3>
          <span className="badge bd-rd" style={{animation:"pulse 2s infinite"}}>{critBins.length} bins &gt;80%</span>
        </div>
        <div style={{overflowX:"auto"}}>
          <table>
            <thead><tr><th>Bin Name</th><th>Area</th><th>Ward</th><th>Type</th><th>Fill Level</th><th>Action</th></tr></thead>
            <tbody>{critBins.slice(0,10).map(b=>(
              <tr key={b.id} style={{cursor:"pointer"}} onClick={()=>setFlyTo({lat:b.lat,lng:b.lng})}>
                <td style={{fontWeight:700}}>{b.name}</td>
                <td style={{color:"var(--ts)"}}>{b.area}</td>
                <td><span className="badge bd-pu" style={{fontSize:9}}>{b.ward}</span></td>
                <td><span className={`badge bd-${b.type==="Recyclable"?"bl":b.type==="Hazardous"?"go":"sf"}`} style={{fontSize:9}}>{b.type}</span></td>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:7,minWidth:110}}>
                    <div style={{flex:1,height:5,background:"rgba(255,255,255,.07)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${b.level}%`,background:"#EF4444",borderRadius:3}}/></div>
                    <span style={{fontFamily:"var(--fm)",fontSize:11,color:"var(--rd3)",fontWeight:700,minWidth:28}}>{b.level}%</span>
                  </div>
                </td>
                <td><button className="btn btn-sf btn-xs">Dispatch 🚛</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// VERIFICATION FLOW
// ─────────────────────────────────────────────────────────────────────────────
const VSTEPS=["Scan","Travel","Throw","Verify"];

const VerifyFlow = ({session,onSuccess,onFailure,onBack}) => {
  const [step,    setStep]    = useState(0);
  const [tLeft,   setTLeft]   = useState(3600);
  const [gps,     setGps]     = useState("idle");
  const [qrModal, setQrModal] = useState(false);
  const [proof,   setProof]   = useState(null);
  const [prevPic, setPrevPic] = useState(null);
  const [busy,    setBusy]    = useState(false);
  const [failR,   setFailR]   = useState("");
  const pRef = useRef(null);
  const bin  = session.assignedBin;
  const wm   = WASTE_META[session.wasteResult?.category]||WASTE_META.residual;

  useEffect(()=>{const t=setInterval(()=>setTLeft(p=>{if(p<=1){clearInterval(t);setFailR("Session expired.");setStep(-1);return 0;}return p-1;}),1000);return ()=>clearInterval(t);},[]);

  const tc=tLeft<300?"tc":tLeft<600?"tu":"";
  const lw=`${(Math.min(Math.max(step,0),3)/3)*85}%`;

  return (
    <div style={{maxWidth:540,margin:"0 auto",paddingBottom:48}}>
      <div style={{display:"flex",alignItems:"center",gap:13,marginBottom:22}}>
        <button className="btn btn-gh btn-sm" onClick={onBack}>← Back</button>
        <div style={{flex:1}}>
          <h2 style={{fontFamily:"var(--fd)",fontSize:19,fontWeight:800,letterSpacing:-.4}}>Bin Verification</h2>
          <div style={{fontSize:11,color:"var(--tm)"}}>Complete to claim WasteCoins + 20% bonus</div>
        </div>
        {step>=0&&step<4&&<div style={{textAlign:"right"}}><div className={`td ${tc}`}>{fmtTime(tLeft)}</div><div style={{fontSize:9,color:"var(--tm)"}}>remaining</div></div>}
      </div>

      {step>=0&&(
        <div style={{position:"relative",marginBottom:28}}>
          <div className="vst">{VSTEPS.map((l,i)=>{const d=step>=4||i<step,a=step<4&&i===step;return <div key={i} className={`vstep ${d?"done":a?"act":"idle"}`}><div className={`vc ${d?"done":a?"act":"idle"}`}>{d?"✓":i+1}</div><div className="vl">{l}</div></div>;})}</div>
          <div className="vline" style={{width:lw}}/>
        </div>
      )}

      {step===0&&(
        <div className="si">
          <div style={{background:"rgba(234,88,12,.06)",border:"1px solid rgba(234,88,12,.2)",borderRadius:17,padding:22,marginBottom:13}}>
            <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:16}}>
              <div style={{fontSize:38}}>{wm.icon}</div>
              <div><div style={{fontFamily:"var(--fd)",fontSize:16,fontWeight:800,textTransform:"capitalize"}}>{session.wasteResult?.item}</div><div className="badge bd-sf" style={{marginTop:5}}>{wm.label} · +{session.pendingPoints} pts pending</div></div>
            </div>
            <div style={{background:"rgba(0,0,0,.2)",borderRadius:10,padding:"10px 13px",marginBottom:16,display:"flex",gap:9}}>
              <span style={{fontSize:16}}>📍</span>
              <div><div style={{fontWeight:700,fontSize:13}}>{bin.name}</div><div style={{fontSize:12,color:"var(--tm)"}}>{bin.area} · {bin.ward} Ward</div><div style={{fontSize:11,color:"var(--sf3)",marginTop:2,fontWeight:600}}>Verification bonus: +{Math.round(session.pendingPoints*.2)} pts</div></div>
            </div>
            <div style={{textAlign:"center",marginBottom:13}}><MockQR value={session.token} size={140}/><div style={{fontSize:10,color:"var(--tm)",marginTop:7,fontFamily:"var(--fm)"}}>TOKEN: {session.token}</div></div>
            <button className="btn btn-sf" style={{width:"100%",justifyContent:"center"}} onClick={()=>setStep(1)}>📍 Heading to Bin →</button>
          </div>
        </div>
      )}

      {step===1&&(
        <div className="si">
          <div className="card" style={{textAlign:"center",padding:30,marginBottom:11}}>
            <div style={{fontSize:48,marginBottom:12}}>📍</div>
            <h3 style={{fontFamily:"var(--fd)",fontSize:16,fontWeight:800,marginBottom:7}}>At the Bin?</h3>
            <p style={{color:"var(--tm)",fontSize:13,marginBottom:20}}>Verify GPS location near <strong style={{color:"var(--tp)"}}>{bin.name}</strong></p>
            {gps==="idle"&&<button className="btn btn-sf btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={()=>{setGps("loading");setTimeout(()=>setGps("near"),1800);}}>🛰️ Verify GPS Location</button>}
            {gps==="loading"&&<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:9}}><div style={{width:38,height:38,border:"3px solid var(--sf4)",borderTopColor:"transparent",borderRadius:"50%",animation:"spin .8s linear infinite"}}/><div style={{color:"var(--sf3)",fontSize:13}}>Checking GPS…</div></div>}
            {gps==="near"&&<div>
              <div style={{background:"rgba(16,185,129,.1)",border:"1px solid rgba(16,185,129,.26)",borderRadius:11,padding:"12px",marginBottom:13,display:"flex",gap:9,alignItems:"center"}}><span style={{fontSize:20}}>✅</span><div style={{textAlign:"left"}}><div style={{fontWeight:700,color:"var(--gr4)"}}>Location Verified!</div><div style={{fontSize:12,color:"var(--tm)"}}>GPS confirms you're near {bin.name}</div></div></div>
              <button className="btn btn-gh btn-sm" style={{width:"100%",justifyContent:"center",marginBottom:9}} onClick={()=>setQrModal(true)}>📷 Show Bin QR Code</button>
              <button className="btn btn-gr" style={{width:"100%",justifyContent:"center"}} onClick={()=>setStep(2)}>✓ QR Confirmed → Proceed</button>
            </div>}
          </div>
        </div>
      )}

      {step===2&&(
        <div className="si">
          <div style={{background:"rgba(16,185,129,.07)",border:"1px solid rgba(16,185,129,.2)",borderRadius:17,padding:26,textAlign:"center",marginBottom:11}}>
            <div style={{fontSize:60,marginBottom:12}} className="floating">{wm.icon}</div>
            <h3 style={{fontFamily:"var(--fd)",fontSize:19,fontWeight:900,marginBottom:7}}>Ready to Throw!</h3>
            <p style={{color:"var(--ts)",fontSize:14,marginBottom:5}}>Place in <strong style={{color:wm.color}}>{wm.bin}</strong></p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,margin:"18px 0"}}>
              <div style={{background:"rgba(0,0,0,.2)",borderRadius:10,padding:13}}><div style={{fontSize:9,color:"var(--tm)",textTransform:"uppercase",marginBottom:3}}>Base Pts</div><div style={{fontFamily:"var(--fm)",fontSize:22,fontWeight:900,color:"var(--sf3)"}}>+{session.pendingPoints}</div></div>
              <div style={{background:"rgba(0,0,0,.2)",borderRadius:10,padding:13}}><div style={{fontSize:9,color:"var(--tm)",textTransform:"uppercase",marginBottom:3}}>Bonus</div><div style={{fontFamily:"var(--fm)",fontSize:22,fontWeight:900,color:"var(--gr4)"}}>+{Math.round(session.pendingPoints*.2)}</div></div>
            </div>
            <button className="btn btn-gr btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={()=>setStep(3)}>🗑️ Thrown! Take Photo Proof →</button>
          </div>
        </div>
      )}

      {step===3&&(
        <div className="si">
          <div className="card" style={{marginBottom:11}}>
            <h3 style={{fontFamily:"var(--fd)",fontSize:14,fontWeight:800,marginBottom:5}}>📸 Proof of Disposal</h3>
            <p style={{color:"var(--tm)",fontSize:12,marginBottom:16}}>Photo showing waste correctly disposed.</p>
            <input ref={pRef} type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{setPrevPic(ev.target.result);setProof("captured");};r.readAsDataURL(f);}}/>
            {!proof
              ? <><div className="pz" onClick={()=>pRef.current?.click()} style={{marginBottom:9}}><div style={{fontSize:40,marginBottom:9}}>📷</div><div style={{fontWeight:700,fontSize:14,marginBottom:2}}>Take Photo</div><div style={{fontSize:12,color:"var(--tm)"}}>Must show bin + waste item</div></div>
                  <button className="btn btn-gh btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>setProof("sim")}>🤖 Demo: Simulate Bin Camera</button></>
              : <div>
                  {proof==="sim"
                    ? <div style={{background:"rgba(16,185,129,.07)",border:"1px solid rgba(16,185,129,.24)",borderRadius:11,padding:"22px",textAlign:"center",marginBottom:11}}><div style={{fontSize:38,marginBottom:7}}>🤖</div><div style={{fontWeight:700,color:"var(--gr4)"}}>Bin Camera Detected!</div><div style={{fontSize:12,color:"var(--tm)",marginTop:3}}>Waste confirmed → {wm.bin}</div></div>
                    : <img src={prevPic} alt="proof" style={{width:"100%",maxHeight:180,objectFit:"cover",borderRadius:11,marginBottom:11,border:"2px solid rgba(16,185,129,.3)"}}/>
                  }
                  <button className="btn btn-sf" style={{width:"100%",justifyContent:"center"}} disabled={busy} onClick={()=>{setBusy(true);setTimeout(()=>{setBusy(false);setStep(4);onSuccess(session);},2000);}}>
                    {busy?<><div style={{width:15,height:15,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"white",borderRadius:"50%",animation:"spin .7s linear infinite"}}/> Processing…</>:"🚀 Submit & Claim Points"}
                  </button>
                </div>
            }
          </div>
        </div>
      )}

      {step===4&&(
        <div className="si" style={{textAlign:"center"}}>
          <div className="card-ok" style={{padding:34,marginBottom:13}}>
            <div style={{width:68,height:68,borderRadius:"50%",background:"linear-gradient(135deg,var(--gr6),var(--gr5))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,margin:"0 auto 16px",boxShadow:"0 0 32px rgba(16,185,129,.5)"}}>✓</div>
            <h2 style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:900,color:"var(--gr4)",marginBottom:7}}>Verified! 🎉</h2>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,margin:"18px 0"}}>
              <div style={{background:"rgba(0,0,0,.2)",borderRadius:11,padding:14}}><div style={{fontSize:9,color:"var(--tm)",textTransform:"uppercase",marginBottom:3}}>Base</div><div style={{fontFamily:"var(--fm)",fontSize:24,fontWeight:900,color:"var(--gr4)"}}>+{session.pendingPoints}</div></div>
              <div style={{background:"rgba(0,0,0,.2)",borderRadius:11,padding:14}}><div style={{fontSize:9,color:"var(--tm)",textTransform:"uppercase",marginBottom:3}}>Bonus</div><div style={{fontFamily:"var(--fm)",fontSize:24,fontWeight:900,color:"var(--sf3)"}}>+{Math.round(session.pendingPoints*.2)}</div></div>
            </div>
            <div style={{background:"rgba(16,185,129,.1)",borderRadius:9,padding:"9px",fontSize:12,color:"var(--gr4)",marginBottom:18}}>🇮🇳 Swachh Bharat contribution recorded · {bin.name}</div>
            <button className="btn btn-gr btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={onBack}>🏠 Dashboard</button>
          </div>
        </div>
      )}

      {step===-1&&(
        <div className="si"><div className="card-er" style={{textAlign:"center",padding:34,marginBottom:13}}>
          <div style={{fontSize:52,marginBottom:13}}>❌</div>
          <h2 style={{fontFamily:"var(--fd)",fontSize:19,fontWeight:800,color:"var(--rd3)",marginBottom:7}}>Verification Failed</h2>
          <p style={{color:"var(--tm)",fontSize:13,marginBottom:14}}>{failR}</p>
          <div style={{background:"rgba(0,0,0,.2)",borderRadius:9,padding:"9px",fontSize:12,color:"var(--tm)",marginBottom:18}}>{session.pendingPoints} pending points expired.</div>
          <button className="btn btn-gh" style={{width:"100%",justifyContent:"center"}} onClick={onBack}>← Back</button>
        </div></div>
      )}

      {qrModal&&<div className="qov" onClick={()=>setQrModal(false)}><div className="qm" onClick={e=>e.stopPropagation()}><div style={{fontSize:26,marginBottom:7}}>🗑️</div><h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:800,marginBottom:3}}>{bin.name}</h3><div style={{fontSize:11,color:"var(--tm)",marginBottom:15}}>{bin.area}</div><MockQR value={`BIN-${bin.id}-WL`} size={170}/><button className="btn btn-gr btn-sm" style={{width:"100%",justifyContent:"center",marginTop:14}} onClick={()=>setQrModal(false)}>✓ QR Scanned</button></div></div>}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PENDING SESSION CARD
// ─────────────────────────────────────────────────────────────────────────────
const PendCard = ({sessions,onContinue}) => {
  if(!sessions.length) return null;
  const total=sessions.reduce((a,s)=>a+s.pendingPoints,0);
  return (
    <div className="card-pn" style={{marginBottom:20}}>
      <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:13}}>
        <div style={{width:38,height:38,borderRadius:10,background:"rgba(245,158,11,.14)",border:"1px solid rgba(245,158,11,.26)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>⏳</div>
        <div style={{flex:1}}><div style={{fontWeight:800,fontSize:13,marginBottom:1}}>{sessions.length} Verification{sessions.length>1?"s":""} Pending</div><div style={{fontSize:11,color:"var(--tm)"}}>Visit bin to claim + 20% bonus</div></div>
        <div className="badge bd-go" style={{fontSize:12}}>⭐ {total} pts</div>
      </div>
      {sessions.slice(0,2).map(s=>{
        const wm=WASTE_META[s.wasteResult?.category]||WASTE_META.residual;
        const tl=Math.max(0,Math.floor((s.expiresAt-Date.now())/1000));
        return (
          <div key={s.id} style={{background:"rgba(0,0,0,.17)",borderRadius:11,padding:"10px 13px",marginBottom:6,display:"flex",alignItems:"center",gap:11}}>
            <div style={{fontSize:20}}>{wm.icon}</div>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:12,textTransform:"capitalize"}}>{s.wasteResult?.item}</div><div style={{fontSize:10,color:"var(--tm)",marginBottom:4}}>{s.assignedBin.name} · +{s.pendingPoints} pts</div><div className="progress pf-go" style={{height:3}}><div className="pf" style={{width:`${(tl/3600)*100}%`,height:"100%"}}/></div></div>
            <div style={{textAlign:"right"}}><div style={{fontFamily:"var(--fm)",fontSize:10,color:"var(--go3)",marginBottom:4}}>{fmtTime(tl)}</div><button className="btn btn-go btn-xs" onClick={()=>onContinue(s)}>Verify →</button></div>
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCAN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const ScanPage = ({onVerify,userArea}) => {
  const [stage,   setStage]   = useState("idle");
  const [preview, setPreview] = useState(null);
  const [b64,     setB64]     = useState(null);
  const [mime,    setMime]    = useState("image/jpeg");
  const [result,  setResult]  = useState(null);
  const [err,     setErr]     = useState("");
  const [prog,    setProg]    = useState(0);
  const fRef=useRef(null), cRef=useRef(null);

  const handleFile = f => {
    if(!f||!f.type.startsWith("image/")){ setErr("Please select a valid image."); return; }
    const r=new FileReader(); r.onload=e=>{ setPreview(e.target.result); setB64(e.target.result.split(",")[1]); setMime(f.type); setStage("preview"); setErr(""); }; r.readAsDataURL(f);
  };

  const analyze = async () => {
    setStage("scanning"); setProg(0);
    const iv=setInterval(()=>setProg(p=>p>=90?90:p+Math.random()*7),280);
    try {
      const res=await classifyWaste(b64,mime); clearInterval(iv); setProg(100);
      setTimeout(()=>{ setResult(res); setStage("result"); },400);
    } catch(e) { clearInterval(iv); setErr("AI analysis failed. Try a clearer photo."); setStage("error"); }
  };

  const go=(res,instant)=>{ onVerify(res,instant); setStage("idle"); setPreview(null); setB64(null); setResult(null); };
  const wm=result?(WASTE_META[result.category]||WASTE_META.residual):null;

  return (
    <div style={{maxWidth:530,margin:"0 auto",paddingBottom:48}}>
      <div style={{marginBottom:22}}>
        <h1 className="fu" style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:800,letterSpacing:-.4,marginBottom:4}}>AI Waste Scanner</h1>
        <p className="fu1" style={{color:"var(--ts)",fontSize:13}}>Claude Vision · Verify at bin for +20% bonus{userArea?<span style={{color:"var(--gr4)",marginLeft:7}}>· 📍 {userArea.name}</span>:""}</p>
      </div>

      {stage==="idle"&&<div className="fu">
        <div style={{border:"2px solid rgba(234,88,12,.3)",borderRadius:17,padding:"40px 26px",textAlign:"center",background:"rgba(0,0,0,.28)",marginBottom:13}}>
          <div className="floating" style={{fontSize:58,marginBottom:12,filter:"drop-shadow(0 0 16px rgba(234,88,12,.5))"}}>📷</div>
          <p style={{fontWeight:700,fontSize:15,marginBottom:4}}>Upload or capture waste image</p>
          <p style={{color:"var(--tm)",fontSize:12}}>AI classifies in &lt;2s · Verify at bin for +20% bonus</p>
        </div>
        <input ref={fRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
        <input ref={cRef} type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:13}}>
          <button className="btn btn-sf" style={{justifyContent:"center",padding:"13px"}} onClick={()=>cRef.current?.click()}>📷 Camera</button>
          <button className="btn btn-gh" style={{justifyContent:"center",padding:"13px"}} onClick={()=>fRef.current?.click()}>📁 Upload</button>
        </div>
        <div className="card" style={{display:"flex",gap:11,alignItems:"center",padding:13}}><span style={{fontSize:18}}>📶</span><div><div style={{fontWeight:700,fontSize:13,marginBottom:1}}>Works Offline</div><div style={{fontSize:11,color:"var(--tm)"}}>Scans cached locally · Verification needs internet</div></div><div className="badge bd-gr" style={{marginLeft:"auto"}}>✓ Ready</div></div>
      </div>}

      {stage==="preview"&&preview&&<div className="fu">
        <div style={{position:"relative",marginBottom:13}}>
          <img src={preview} alt="" style={{width:"100%",maxHeight:280,objectFit:"cover",borderRadius:17,border:"2px solid rgba(234,88,12,.3)",display:"block"}}/>
          <button className="btn btn-gh btn-sm" onClick={()=>{setStage("idle");setPreview(null);}} style={{position:"absolute",top:9,right:9}}>✕</button>
        </div>
        <button className="btn btn-sf" style={{width:"100%",justifyContent:"center",padding:"13px",fontSize:15}} onClick={analyze}>🔍 Analyze with AI</button>
      </div>}

      {stage==="scanning"&&<div className="fu" style={{textAlign:"center"}}>
        <div style={{position:"relative",marginBottom:18}}>
          {preview&&<img src={preview} alt="" style={{width:"100%",maxHeight:200,objectFit:"cover",borderRadius:17,opacity:.38,display:"block"}}/>}
          <div style={{position:"absolute",left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,var(--sf4),var(--gr4),transparent)",animation:"scanLine 2s ease-in-out infinite",pointerEvents:"none",boxShadow:"0 0 9px var(--sf4)"}}/>
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"rgba(4,8,15,.5)",borderRadius:17}}>
            <div style={{display:"flex",gap:5,marginBottom:11}}>{[0,1,2,3,4].map(i=><div key={i} style={{width:4,height:26,borderRadius:2,background:"var(--sf4)",animation:`waveBar .8s ${i*.12}s ease-in-out infinite`}}/>)}</div>
            <div style={{fontFamily:"var(--fm)",fontSize:12,color:"var(--sf3)"}}>Analyzing… {Math.round(prog)}%</div>
          </div>
        </div>
        <div className="progress" style={{marginBottom:11}}><div className="pf" style={{width:`${prog}%`}}/></div>
        {["Preprocessing","Feature extraction","Classification","Scoring"].map((s,i)=>(
          <div key={i} style={{display:"flex",gap:8,padding:"5px 0",opacity:prog>i*25?1:.3,transition:"opacity .5s"}}>
            <div style={{width:15,height:15,borderRadius:"50%",background:prog>i*25+25?"var(--gr5)":prog>i*25?"var(--sf4)":"var(--bs)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,flexShrink:0}}>{prog>i*25+25?"✓":""}</div>
            <span style={{fontSize:12,color:prog>i*25?"var(--tp)":"var(--tm)"}}>{s}</span>
          </div>
        ))}
      </div>}

      {stage==="result"&&result&&wm&&<div className="fu">
        {preview&&<img src={preview} alt="" style={{width:"100%",maxHeight:150,objectFit:"cover",borderRadius:13,marginBottom:13,border:`2px solid ${wm.color}30`}}/>}
        <div style={{background:"var(--bg8)",borderRadius:17,overflow:"hidden",border:`2px solid ${wm.color}25`,marginBottom:13}}>
          <div style={{background:`${wm.color}0e`,padding:"18px 18px 14px",borderBottom:`1px solid ${wm.color}20`}}>
            <div style={{display:"flex",gap:11,alignItems:"center"}}>
              <div style={{fontSize:42}}>{wm.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontFamily:"var(--fd)",fontSize:17,fontWeight:800,textTransform:"capitalize",letterSpacing:-.3}}>{result.item}</div>
                {result.material&&<div style={{fontSize:10,color:"var(--tm)",marginTop:1}}>{result.material}</div>}
                <div className="badge" style={{background:`${wm.color}18`,color:wm.color,border:`1px solid ${wm.color}35`,marginTop:5}}>{wm.label}</div>
              </div>
              <CP v={result.confidence||80} sz="{60}" sw={6} c={wm.color}><div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:11,color:wm.color}}>{result.confidence||80}%</div></CP>
            </div>
          </div>
          <div style={{padding:16}}>
            {result.tip&&<div style={{display:"flex",gap:8,background:"rgba(234,88,12,.05)",border:"1px solid rgba(234,88,12,.13)",borderRadius:10,padding:"9px 11px",marginBottom:10}}>
              <span style={{fontSize:14,flexShrink:0}}>💡</span><div style={{fontSize:12,color:"var(--ts)",lineHeight:1.6}}>{result.tip}</div>
            </div>}
            {result.swachh_bharat&&<div style={{display:"flex",gap:8,background:"rgba(59,130,246,.05)",border:"1px solid rgba(59,130,246,.13)",borderRadius:10,padding:"9px 11px",marginBottom:14}}>
              <span style={{fontSize:14,flexShrink:0}}>🇮🇳</span><div style={{fontSize:12,color:"var(--ts)",lineHeight:1.6}}>{result.swachh_bharat}</div>
            </div>}
            <div style={{background:"rgba(245,158,11,.05)",border:"1px solid rgba(245,158,11,.17)",borderRadius:11,padding:13,marginBottom:9}}>
              <div style={{fontWeight:700,fontSize:12,marginBottom:7}}>⭐ Verify at Bin → Earn More</div>
              <div style={{display:"flex",gap:7,marginBottom:11}}>
                {[{v:result.points||wm.pts,l:"base"},{v:Math.round((result.points||wm.pts)*.2),l:"bonus"},{v:Math.round((result.points||wm.pts)*1.2),l:"total",h:true}].map((x,i)=>(
                  <div key={i} style={{flex:1,textAlign:"center",background:x.h?"rgba(16,185,129,.09)":"rgba(0,0,0,.2)",borderRadius:8,padding:"7px 3px",border:x.h?"1px solid rgba(16,185,129,.2)":undefined}}>
                    <div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:16,color:x.h?"var(--gr4)":i===1?"var(--sf3)":"var(--ts)"}}>+{x.v}</div>
                    <div style={{fontSize:9,color:"var(--tm)"}}>{x.l}</div>
                  </div>
                ))}
              </div>
              <button className="btn btn-go" style={{width:"100%",justifyContent:"center"}} onClick={()=>go(result,false)}>
                📍 Verify at Bin → Earn {Math.round((result.points||wm.pts)*1.2)} pts
              </button>
            </div>
            <button className="btn btn-gh btn-sm" style={{width:"100%",justifyContent:"center",opacity:.6}} onClick={()=>go(result,true)}>
              Skip – claim {result.points||wm.pts} pts now (no bonus)
            </button>
          </div>
        </div>
        <button className="btn btn-gh btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>{setStage("idle");setPreview(null);setResult(null);}}>🔄 Scan Another</button>
      </div>}

      {(stage==="error"||err)&&<div style={{background:"rgba(239,68,68,.07)",border:"1px solid rgba(239,68,68,.2)",borderRadius:13,padding:16,marginBottom:13}}>
        <div style={{fontWeight:700,color:"var(--rd3)",marginBottom:4}}>⚠️ Failed</div>
        <div style={{fontSize:12,color:"var(--tm)",marginBottom:10}}>{err}</div>
        <button className="btn btn-gh btn-sm" onClick={()=>{setStage("idle");setErr("");setPreview(null);}}>Try Again</button>
      </div>}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CITIZEN DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
const CitizenDash = ({cPts,pPts,pendSess,onContinue,userArea,onSetArea}) => {
  const level=Math.floor(cPts/500)+1;
  const nearby=userArea?nearbyBins(userArea.lat,userArea.lng,5):[];
  const [flyTo,setFlyTo]=useState(userArea);

  return (
    <div style={{paddingBottom:48}}>
      <PendCard sessions={pendSess} onContinue={onContinue}/>

      {/* Hero */}
      <div style={{background:"linear-gradient(135deg,#0A1F0A,#0F2A1A 40%,#0A1628 100%)",borderRadius:20,padding:22,marginBottom:20,border:"1px solid rgba(16,185,129,.17)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-18,top:-18,opacity:.06}}><Chakra size={240} op={1}/></div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",position:"relative",zIndex:2,flexWrap:"wrap",gap:13}}>
          <div>
            <div style={{fontSize:10,color:"var(--gr4)",fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Welcome back</div>
            <h2 style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:900,letterSpacing:-.5,marginBottom:8}}>Priya Sharma</h2>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              <span className="badge bd-sf">🔥 21-day streak</span>
              <span className="badge bd-gr">Level {level}</span>
              {userArea&&<span className="badge bd-bl">📍 {userArea.name}</span>}
            </div>
          </div>
          <div>
            <div style={{fontFamily:"var(--fm)",fontSize:34,fontWeight:900,color:"#fff",lineHeight:1}}><AN v={cPts}/></div>
            {pPts>0&&<div style={{fontFamily:"var(--fm)",fontSize:16,fontWeight:700,color:"var(--go3)",lineHeight:1,marginTop:2}}>+{pPts} <span style={{fontSize:10}}>pending</span></div>}
            <div style={{fontSize:11,color:"var(--gr4)",marginTop:4}}>WasteCoins</div>
          </div>
        </div>
        <div style={{marginTop:14,position:"relative",zIndex:2}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:"var(--gr4)",marginBottom:4}}><span>{cPts%500}/500 to Level {level+1}</span><span>{Math.round((cPts%500)/5)}%</span></div>
          <div className="progress"><div className="pf pf-gr" style={{width:`${(cPts%500)/5}%`}}/></div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13,marginBottom:20}} className="g4">
        {[{v:47,sx:" kg",l:"Sorted",icon:"♻️",c:"var(--sf4)",sp:[10,18,22,30,40,47]},{v:18,sx:" kg",l:"CO₂ Saved",icon:"🌿",c:"var(--gr4)",sp:[3,6,9,12,15,18]},{v:156,sx:"",l:"Total Scans",icon:"📷",c:"var(--bl3)",sp:[20,40,70,90,120,156]},{v:cPts,sx:"",l:"Confirmed Pts",icon:"✅",c:"var(--go3)",sp:[200,600,1200,1800,2400,cPts]}].map((s,i)=>(
          <div key={i} className="sc" style={{padding:"14px 14px 11px"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontSize:18}}>{s.icon}</span><div style={{width:50,height:22}}><Spark data={s.sp} c={s.c} h={22}/></div></div>
            <div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:18,color:s.c}}><AN v={s.v} sx={s.sx}/></div>
            <div style={{fontSize:11,color:"var(--tm)",marginTop:3}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Nearby bins + map */}
      <div className="card" style={{marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
          <h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:700}}>📍 Nearest Bins{userArea?` — ${userArea.name}`:""}</h3>
          <button className="btn btn-gh btn-sm" onClick={onSetArea}>Change Area</button>
        </div>
        {userArea?(
          <>
            <LeafletMap bins={DELHI_BINS} height={250} zoom={14} flyTo={flyTo} onBinClick={b=>setFlyTo({lat:b.lat,lng:b.lng})}/>
            <div style={{marginTop:11,display:"flex",flexDirection:"column",gap:5}}>
              {nearby.map(b=>{
                const col=binColor(b.level);
                return (
                  <div key={b.id} onClick={()=>setFlyTo({lat:b.lat,lng:b.lng})} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:10,background:"rgba(255,255,255,.03)",border:"1px solid var(--bs)",cursor:"pointer",transition:"all .15s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=`${col}50`;e.currentTarget.style.background=`${col}0a`;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bs)";e.currentTarget.style.background="rgba(255,255,255,.03)";}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:col,flexShrink:0,boxShadow:`0 0 5px ${col}80`}}/>
                    <div style={{flex:1}}><div style={{fontWeight:600,fontSize:12}}>{b.name}</div><div style={{fontSize:10,color:"var(--tm)"}}>{b.area}</div></div>
                    <div style={{textAlign:"right"}}><div style={{fontFamily:"var(--fm)",fontSize:11,color:col,fontWeight:700}}>{b.level}%</div><div style={{fontSize:9,color:"var(--tm)"}}>{b.dist.toFixed(1)} km</div></div>
                    <span className={`badge bd-${b.type==="Recyclable"?"bl":b.type==="Hazardous"?"go":"gr"}`} style={{fontSize:9}}>{b.type}</span>
                  </div>
                );
              })}
            </div>
          </>
        ):(
          <div style={{textAlign:"center",padding:"26px 0"}}>
            <div style={{fontSize:38,marginBottom:9}}>📍</div>
            <div style={{fontWeight:700,fontSize:14,marginBottom:5}}>Set your location to see nearby bins</div>
            <button className="btn btn-sf btn-sm" onClick={onSetArea}>Detect My Area</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// IOT PAGE
// ─────────────────────────────────────────────────────────────────────────────
const IoTPage = ({userArea}) => {
  const [bins,  setBins]  = useState(DELHI_BINS);
  const [qrBin, setQrBin] = useState(null);
  const [flyTo, setFlyTo] = useState(userArea||null);
  const [filt,  setFilt]  = useState("all");

  useEffect(()=>{
    const t=setInterval(()=>setBins(p=>p.map(b=>({...b,level:Math.min(100,Math.max(0,b.level+Math.floor(Math.random()*5-2))),status:b.level>85?"full":b.level>55?"medium":"ok"}))),3000);
    return ()=>clearInterval(t);
  },[]);

  const shown=filt==="all"?bins:bins.filter(b=>filt==="full"?b.level>80:b.level<=55);

  return (
    <div style={{paddingBottom:48}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
        <div>
          <h1 className="fu" style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:800,letterSpacing:-.4,marginBottom:4}}>IoT Bin Intelligence</h1>
          <p className="fu1" style={{color:"var(--ts)",fontSize:13}}>60 bins across Delhi · Live refresh every 3s{userArea?` · 📍 ${userArea.name}`:""}</p>
        </div>
        <div className="badge bd-gr" style={{padding:"7px 13px",animation:"pulse 3s infinite"}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:"var(--gr4)"}}/> Live
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13,marginBottom:18}} className="g4">
        {[{v:bins.length,l:"Monitored",icon:"📡",c:"var(--sf4)"},{v:bins.filter(b=>b.level>80).length,l:"Critical",icon:"🔴",c:"var(--rd3)"},{v:bins.filter(b=>b.level<=55).length,l:"Normal",icon:"✅",c:"var(--gr4)"},{v:"99.2%",l:"Uptime",icon:"⚡",c:"var(--bl3)"}].map((s,i)=>(
          <div key={i} className="sc"><div style={{fontSize:18,marginBottom:8}}>{s.icon}</div><div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:19,color:s.c}}>{typeof s.v==="number"?<AN v={s.v}/>:s.v}</div><div style={{fontSize:11,color:"var(--tm)",marginTop:3}}>{s.l}</div></div>
        ))}
      </div>

      <div className="card" style={{marginBottom:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:11}}>
          <h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:700}}>Live Delhi Map — All 60 Bins</h3>
          <div style={{display:"flex",gap:7}}>
            {[["all","All"],["full","Critical"],["ok","Normal"]].map(([v,l])=>(
              <button key={v} className={`btn btn-xs ${filt===v?"btn-sf":"btn-gh"}`} onClick={()=>setFilt(v)}>{l}</button>
            ))}
          </div>
        </div>
        <LeafletMap bins={shown} height={360} zoom={11} flyTo={flyTo} onBinClick={b=>{setFlyTo({lat:b.lat,lng:b.lng});setQrBin(b);}}/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13}} className="g3">
        {bins.filter(b=>b.level>75).slice(0,6).map(b=>{
          const col=binColor(b.level);
          return (
            <div key={b.id} className="card" style={{border:`1px solid ${col}20`,padding:15}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <div><div style={{fontWeight:700,fontSize:11,marginBottom:2}}>{b.name}</div><span className="badge bd-sf" style={{fontSize:8}}>{b.area}</span></div>
                <CP v={b.level} sz={52} sw={5} c={col}><div style={{fontFamily:"var(--fm)",fontWeight:800,fontSize:10,color:col}}>{b.level}%</div></CP>
              </div>
              <button className="btn btn-gh btn-xs" style={{width:"100%",justifyContent:"center"}} onClick={()=>{setQrBin(b);setFlyTo({lat:b.lat,lng:b.lng});}}>📷 QR</button>
            </div>
          );
        })}
      </div>

      {qrBin&&<div className="qov" onClick={()=>setQrBin(null)}><div className="qm" onClick={e=>e.stopPropagation()}><div style={{fontSize:26,marginBottom:7}}>🗑️</div><h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:800,marginBottom:3}}>{qrBin.name}</h3><div style={{fontSize:11,color:"var(--tm)",marginBottom:4}}>{qrBin.area} · {qrBin.ward}</div><span className={`badge bd-${qrBin.type==="Recyclable"?"bl":qrBin.type==="Hazardous"?"go":"gr"}`} style={{marginBottom:14}}>{qrBin.type}</span><br/><MockQR value={`BIN-${qrBin.id}-WL-DL`} size={180}/><div style={{fontSize:11,color:"var(--sf3)",marginTop:11,marginBottom:13,background:"rgba(234,88,12,.07)",borderRadius:8,padding:"7px 11px"}}>Fixed QR on physical bin — scan during verification flow</div><button className="btn btn-gh btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>setQrBin(null)}>Close</button></div></div>}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// REWARDS PAGE
// ─────────────────────────────────────────────────────────────────────────────
const RewardsPage = ({cPts,pPts,onRedeem}) => {
  const [toast,setToast]=useState(null);
  const handle=p=>{if(cPts>=p.pts){onRedeem(p.pts);setToast(p);setTimeout(()=>setToast(null),3000);}};
  return (
    <div style={{paddingBottom:48}}>
      <h1 className="fu" style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:800,letterSpacing:-.4,marginBottom:4}}>Rewards & Perks</h1>
      <p className="fu1" style={{color:"var(--ts)",fontSize:13,marginBottom:20}}>Redeem WasteCoins for Delhi government benefits</p>
      <div style={{background:"linear-gradient(135deg,#0A1628,#0A1F2A)",borderRadius:20,padding:22,marginBottom:20,border:"1px solid rgba(59,130,246,.2)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-18,top:-18,opacity:.04}}><Chakra size={220} op={1}/></div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",zIndex:2,flexWrap:"wrap",gap:13}}>
          <div>
            <div style={{fontSize:10,color:"var(--bl3)",textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Confirmed Balance</div>
            <div style={{fontFamily:"var(--fm)",fontSize:40,fontWeight:900,lineHeight:1}}><AN v={cPts}/></div>
            <div style={{fontSize:12,color:"var(--bl3)",marginTop:4}}>WasteCoins available</div>
            {pPts>0&&<span className="badge bd-go" style={{marginTop:6}}>⏳ {pPts} pending</span>}
          </div>
          <div>{[["Total Earned","3,140"],["Redeemed","300"]].map(([l,v])=><div key={l} style={{marginBottom:8,textAlign:"right"}}><div style={{fontSize:9,color:"var(--tm)",textTransform:"uppercase"}}>{l}</div><div style={{fontFamily:"var(--fm)",fontWeight:700,color:"var(--bl3)",fontSize:14}}>{v}</div></div>)}</div>
        </div>
      </div>
      {toast&&<div style={{background:"rgba(16,185,129,.09)",border:"1px solid rgba(16,185,129,.28)",borderRadius:12,padding:"11px 16px",marginBottom:17,display:"flex",gap:10,animation:"fadeUp .3s ease"}}><span style={{fontSize:20}}>🎉</span><div><div style={{fontWeight:700,color:"var(--gr4)"}}>Redeemed: {toast.title}!</div><div style={{fontSize:12,color:"var(--tm)"}}>Voucher sent to mobile.</div></div></div>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:15,marginBottom:26}} className="g3">
        {PERKS.map((p,i)=>{ const can=cPts>=p.pts; return (
          <div key={p.id} className="card" style={{opacity:can?1:.5,position:"relative"}}>
            {!can&&<div style={{position:"absolute",top:10,right:10,fontSize:13}}>🔒</div>}
            <div style={{fontSize:32,marginBottom:10}}>{p.icon}</div>
            <h3 style={{fontWeight:700,fontSize:13,marginBottom:4}}>{p.title}</h3>
            <p style={{fontSize:12,color:"var(--ts)",marginBottom:12,lineHeight:1.5}}>{p.desc}</p>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontFamily:"var(--fm)",fontWeight:700,color:can?"var(--sf3)":"var(--tm)",fontSize:11}}>⭐ {p.pts.toLocaleString("en-IN")}</div>
              <button onClick={()=>handle(p)} style={{background:can?"linear-gradient(135deg,var(--sf5),var(--sf4))":"rgba(255,255,255,.05)",color:can?"#fff":"var(--tm)",border:"none",padding:"5px 13px",borderRadius:8,cursor:can?"pointer":"not-allowed",fontFamily:"var(--fb)",fontWeight:700,fontSize:12}}>{can?"Redeem":"Need more"}</button>
            </div>
          </div>
        );})}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS PAGE
// ─────────────────────────────────────────────────────────────────────────────
const SettingsPage = ({role,onLogout,userArea,onSetArea}) => {
  const [lang,setLang]=useState("en");
  const [notifs,setNotifs]=useState({scan:true,pickup:true,verify:true,rewards:true,alerts:false});
  const Tog=({v,t})=><div style={{width:44,height:24,borderRadius:12,background:v?"var(--gr6)":"rgba(255,255,255,.1)",position:"relative",cursor:"pointer",transition:"background .28s"}} onClick={t}><div style={{position:"absolute",top:3,width:18,height:18,background:"#fff",borderRadius:"50%",transition:"left .28s cubic-bezier(.34,1.56,.64,1)",left:v?22:3,boxShadow:"0 2px 5px rgba(0,0,0,.3)"}}/></div>;
  return (
    <div style={{maxWidth:580,paddingBottom:48}}>
      <h1 className="fu" style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:800,letterSpacing:-.4,marginBottom:20}}>Settings & Profile</h1>
      <div className="card" style={{marginBottom:16}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:18}}>
          <div style={{width:60,height:60,borderRadius:15,background:role==="municipality"?"linear-gradient(135deg,var(--pu5),var(--bl7))":"linear-gradient(135deg,var(--sf5),var(--bl7))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,fontFamily:"var(--fd)"}}>P</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:16,letterSpacing:-.3}}>Priya Sharma</div>
            <div style={{color:"var(--tm)",fontSize:12}}>priya.sharma@gmail.com</div>
            <div style={{display:"flex",gap:7,marginTop:6,flexWrap:"wrap"}}>
              <span className={`badge ${role==="municipality"?"bd-pu":role==="collector"?"bd-bl":"bd-sf"}`}>{role==="municipality"?"🏛️ Municipality":role==="collector"?"🚛 Collector":"🏠 Citizen"}</span>
              {userArea&&<span className="badge bd-gr">📍 {userArea.name}</span>}
            </div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:13}}>
          {[["Full Name","Priya Sharma"],["Mobile","+91 98765 43210"],["Area",userArea?.name||"Not set"],["Ward",userArea?.ward||"—"]].map(([l,v])=>(
            <div key={l}><label style={{fontSize:9,fontWeight:700,color:"var(--tm)",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:.8}}>{l}</label><input defaultValue={v}/></div>
          ))}
        </div>
        <button className="btn btn-gh btn-sm" onClick={onSetArea}>📍 Update Location</button>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <h3 style={{fontFamily:"var(--fd)",fontSize:12,fontWeight:700,marginBottom:11}}>🌐 Language</h3>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:11}}>
          {[["en","English","Waste Management"],["hi","हिन्दी","अपशिष्ट प्रबंधन"]].map(([v,l,pr])=>(
            <div key={v} onClick={()=>setLang(v)} style={{padding:"11px",borderRadius:10,textAlign:"center",cursor:"pointer",border:"1px solid",borderColor:lang===v?"var(--sf4)":"var(--bs)",background:lang===v?"rgba(234,88,12,.1)":"rgba(255,255,255,.02)"}}>
              <div style={{fontWeight:700,fontSize:13,color:lang===v?"var(--sf3)":"var(--tm)",fontFamily:v==="hi"?"var(--fh)":"var(--fb)",marginBottom:2}}>{l}</div>
              <div style={{fontSize:10,color:"var(--tm)",fontFamily:v==="hi"?"var(--fh)":"var(--fb)"}}>{pr}</div>
            </div>
          ))}
        </div>
        {lang==="hi"&&<div style={{padding:"9px 13px",background:"rgba(234,88,12,.06)",borderRadius:8,fontSize:13,color:"var(--sf3)",fontFamily:"var(--fh)"}}>स्वागत है! ♻️ स्वच्छ दिल्ली अभियान!</div>}
      </div>
      <div className="card" style={{marginBottom:16}}>
        <h3 style={{fontFamily:"var(--fd)",fontSize:12,fontWeight:700,marginBottom:11}}>🔔 Notifications</h3>
        {[["scan","Daily scan reminders"],["pickup","Bin pickup alerts"],["verify","Verification expiry"],["rewards","Points & rewards"],["alerts","Emergency alerts"]].map(([k,l])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid var(--bs)"}}>
            <span style={{fontSize:13,color:"var(--ts)"}}>{l}</span>
            <Tog v={notifs[k]} t={()=>setNotifs({...notifs,[k]:!notifs[k]})}/>
          </div>
        ))}
      </div>
      <button onClick={onLogout} style={{width:"100%",background:"rgba(239,68,68,.07)",border:"1px solid rgba(239,68,68,.2)",color:"var(--rd3)",padding:"12px",borderRadius:12,cursor:"pointer",fontFamily:"var(--fb)",fontWeight:700,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
        🚪 Sign Out
      </button>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// LANDING
// ─────────────────────────────────────────────────────────────────────────────
const Landing = ({onSignup}) => (
  <div style={{background:"var(--bg0)",minHeight:"100vh"}}>
    <div className="tricolor"/>
    <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 42px",borderBottom:"1px solid var(--bs)",background:"rgba(4,8,15,.92)",backdropFilter:"blur(20px)",position:"sticky",top:4,zIndex:100}}>
      <div style={{display:"flex",alignItems:"center",gap:11}}>
        <div style={{width:38,height:38,borderRadius:10,background:"linear-gradient(135deg,#EA580C,#F97316)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:"0 4px 16px rgba(234,88,12,.4)"}}>♻️</div>
        <div>
          <div style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:17,letterSpacing:-.5}}>WasteLoop</div>
          <div style={{fontSize:7,color:"var(--sf3)",letterSpacing:2,textTransform:"uppercase",fontFamily:"var(--fm)"}}>Delhi · Swachh Bharat v4</div>
        </div>
      </div>
      <button className="btn btn-sf btn-sm" onClick={()=>onSignup(null)}>Get Started →</button>
    </nav>

    <div style={{background:"linear-gradient(135deg,#0A0F1C,#14200A 30%,#0A1628 60%,#150A08 100%)",backgroundSize:"400% 400%",animation:"gradS 12s ease infinite",padding:"88px 42px 70px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:"5%",top:"5%",opacity:.05}}><Chakra size={460} op={1}/></div>
      <div style={{maxWidth:840,margin:"0 auto",textAlign:"center",position:"relative",zIndex:2}}>
        <div className="fu" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",background:"rgba(234,88,12,.1)",border:"1px solid rgba(234,88,12,.26)",borderRadius:50,marginBottom:26}}>
          <span style={{fontSize:13}}>🇮🇳</span><span style={{fontSize:12,fontWeight:700,color:"var(--sf3)"}}>Swachh Bharat · Smart Cities Mission · Digital India</span>
        </div>
        <h1 className="fu1" style={{fontFamily:"var(--fd)",fontSize:"clamp(1.8rem,5vw,3.7rem)",fontWeight:900,lineHeight:1.1,letterSpacing:"-2px",marginBottom:20}}>
          Delhi's Smartest<br/>
          <span style={{background:"linear-gradient(135deg,#FF6B00,#FB923C,#FCD34D)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Waste Intelligence</span><br/>
          <span style={{background:"linear-gradient(135deg,#059669,#10B981,#34D399)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Platform</span>
        </h1>
        <p className="fu2" style={{fontSize:15,color:"var(--ts)",maxWidth:560,margin:"0 auto 38px",lineHeight:1.8}}>
          Real-time Leaflet map · 60 IoT bins across Delhi · GPS-based nearest bin finder · AI waste scan · Route optimizer for garbage pickers · Municipality hotspot command
        </p>
        <div className="fu3" style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button className="btn btn-sf btn-lg" onClick={()=>onSignup("citizen")}>🏠 Citizen Login</button>
          <button className="btn btn-bl btn-lg" onClick={()=>onSignup("collector")}>🚛 Garbage Picker</button>
          <button className="btn btn-pu btn-lg" onClick={()=>onSignup("municipality")}>🏛️ Municipality Login</button>
        </div>
      </div>
    </div>

    <div style={{background:"var(--bg9)",borderTop:"1px solid var(--bs)",borderBottom:"1px solid var(--bs)"}}>
      <div style={{maxWidth:1000,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)"}}>
        {[{v:"60",u:"+ bins",l:"IoT-enabled across Delhi",icon:"📡",c:"#3B82F6"},{v:"20",u:" areas",l:"Real Delhi neighborhoods",icon:"🗺️",c:"#10B981"},{v:"4",u:" roles",l:"Citizen · Picker · Admin · Muni",icon:"👥",c:"#EA580C"},{v:"Live",u:"",l:"Real-time hotspot tracking",icon:"🔥",c:"#F59E0B"}].map((s,i)=>(
          <div key={i} style={{padding:"26px 22px",borderRight:i<3?"1px solid var(--bs)":undefined,textAlign:"center"}}>
            <div style={{fontSize:24,marginBottom:8}}>{s.icon}</div>
            <div style={{fontFamily:"var(--fm)",fontWeight:700,fontSize:22,color:s.c,marginBottom:3}}>{s.v}{s.u}</div>
            <div style={{fontSize:11,color:"var(--tm)",lineHeight:1.4}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>

    <footer style={{borderTop:"1px solid var(--bs)",padding:"28px 42px",textAlign:"center"}}>
      <div style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:14,marginBottom:7}}>♻️ WasteLoop Delhi v4</div>
      <div style={{fontSize:10,color:"var(--tm)",fontFamily:"var(--fm)"}}>© 2025 WasteLoop · Ministry of Housing & Urban Affairs · MCD Delhi · Swachh Bharat Mission</div>
    </footer>

    <div className="floating" style={{position:"fixed",bottom:22,right:22,zIndex:300,background:"linear-gradient(135deg,#EA580C,#F97316)",borderRadius:15,padding:"11px 16px",cursor:"pointer",boxShadow:"0 8px 32px rgba(234,88,12,.48)"}} onClick={()=>onSignup(null)}>
      <div style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:11,marginBottom:1}}>🚀 Live Demo</div>
      <div style={{fontSize:10,color:"rgba(255,255,255,.75)"}}>WasteLoop Delhi →</div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// AUTH MODAL
// ─────────────────────────────────────────────────────────────────────────────
const AuthModal = ({preRole,onClose,onAuth}) => {
  const [signup,setSignup]=useState(true);
  const [form,setForm]=useState({name:"",email:"",password:"",role:preRole||"citizen"});
  const roles=[
    {v:"citizen",     l:"🏠 Citizen",      d:"Scan, earn, redeem"},
    {v:"collector",   l:"🚛 Garbage Picker",d:"Route assignment"},
    {v:"admin",       l:"📊 Admin",         d:"Full analytics"},
    {v:"municipality",l:"🏛️ Municipality",  d:"Hotspot command"},
  ];
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.84)",zIndex:700,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(14px)"}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"var(--bg8)",border:"1px solid var(--bm)",borderRadius:22,padding:38,width:"100%",maxWidth:430,animation:"fadeUp .3s cubic-bezier(.34,1.56,.64,1)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:"linear-gradient(90deg,#FF9933,#fff,#138808)"}}/>
        <div style={{textAlign:"center",marginBottom:26}}>
          <div style={{fontSize:36,marginBottom:9}}>♻️</div>
          <h2 style={{fontFamily:"var(--fd)",fontWeight:800,fontSize:19,letterSpacing:-.4}}>{signup?"Join WasteLoop Delhi":"Welcome Back"}</h2>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {signup&&<div><label style={{fontSize:9,fontWeight:700,color:"var(--tm)",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:.8}}>Full Name</label><input placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div>}
          <div><label style={{fontSize:9,fontWeight:700,color:"var(--tm)",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:.8}}>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div>
          <div><label style={{fontSize:9,fontWeight:700,color:"var(--tm)",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:.8}}>Password</label><input type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></div>
          {signup&&(
            <div>
              <label style={{fontSize:9,fontWeight:700,color:"var(--tm)",display:"block",marginBottom:6,textTransform:"uppercase",letterSpacing:.8}}>Role</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                {roles.map(r=>(
                  <div key={r.v} onClick={()=>setForm({...form,role:r.v})} style={{padding:"9px 8px",borderRadius:9,cursor:"pointer",border:"1px solid",transition:"all .15s",borderColor:form.role===r.v?(r.v==="municipality"?"var(--pu5)":"var(--sf4)"):"var(--bs)",background:form.role===r.v?(r.v==="municipality"?"rgba(139,92,246,.12)":"rgba(234,88,12,.1)"):"rgba(255,255,255,.02)"}}>
                    <div style={{fontWeight:700,fontSize:12,color:form.role===r.v?(r.v==="municipality"?"var(--pu3)":"var(--sf3)"):"var(--tm)",marginBottom:1}}>{r.l}</div>
                    <div style={{fontSize:10,color:"var(--tm)"}}>{r.d}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <button className="btn btn-sf" onClick={()=>onAuth(form.role)} style={{justifyContent:"center",marginTop:5,padding:"12px"}}>{signup?"🌱 Create Account":"Sign In →"}</button>
        </div>
        <p style={{textAlign:"center",fontSize:12,color:"var(--tm)",marginTop:16}}>
          {signup?"Already have an account? ":"New here? "}
          <span style={{color:"var(--sf3)",cursor:"pointer",fontWeight:700}} onClick={()=>setSignup(!signup)}>{signup?"Sign in":"Create account"}</span>
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
const Sidebar = ({role,page,setPage,cPts,pPts,pendN,userArea,isOpen,onClose}) => {
  const isMu=role==="municipality", isCo=role==="collector";
  const nav=[
    ...(isMu?[{id:"muni",icon:"🔥",label:"Hotspot Command",mu:true},{id:"iot",icon:"📡",label:"IoT Bins",mu:true},{id:"settings",icon:"⚙️",label:"Settings"}]
        :isCo?[{id:"dashboard",icon:"🏠",label:"Fleet Ops"},{id:"route",icon:"🚛",label:"Route Planner",tag:"NEW"},{id:"iot",icon:"📡",label:"IoT Bins"},{id:"settings",icon:"⚙️",label:"Settings"}]
        :[{id:"dashboard",icon:"🏠",label:"Dashboard"},{id:"scan",icon:"📷",label:"AI Scan",tag:"AI"},{id:"iot",icon:"📡",label:"IoT Bins"},{id:"rewards",icon:"🏆",label:"Rewards"},{id:"settings",icon:"⚙️",label:"Settings"}]
    )
  ];
  return (
    <div className={`sidebar${isOpen?" open":""}`}>
      <div style={{height:4,background:isMu?"linear-gradient(90deg,#8B5CF6,#3B82F6)":"linear-gradient(90deg,#FF9933,#fff,#138808)"}}/>
      <div style={{padding:"15px 15px 12px",borderBottom:"1px solid var(--bs)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:9,background:isMu?"linear-gradient(135deg,var(--pu5),var(--bl7))":"linear-gradient(135deg,var(--sf5),var(--sf4))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0,boxShadow:`0 4px 12px ${isMu?"rgba(139,92,246,.4)":"rgba(234,88,12,.4)"}`}}>♻️</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"var(--fd)",fontWeight:900,fontSize:15,letterSpacing:"-.5px"}}>WasteLoop</div>
            <div style={{fontSize:7,color:isMu?"var(--pu3)":"var(--sf3)",letterSpacing:1.5,textTransform:"uppercase",fontFamily:"var(--fm)"}}>Delhi {isMu?"· Muni":"· v4"}</div>
          </div>
          {isOpen&&<button onClick={onClose} style={{background:"none",border:"none",color:"var(--tm)",cursor:"pointer",fontSize:16}}>✕</button>}
        </div>
      </div>
      <div style={{padding:"10px 12px",borderBottom:"1px solid var(--bs)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
          <div style={{width:30,height:30,borderRadius:8,background:isMu?"linear-gradient(135deg,var(--pu5),var(--bl7))":"linear-gradient(135deg,var(--sf5),var(--bl7))",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:11,flexShrink:0}}>P</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:700,fontSize:12,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>Priya Sharma</div>
            <div style={{fontSize:9,color:"var(--tm)"}}>{isMu?"🏛️ Municipality":isCo?"🚛 Picker":"🏠 Citizen"}{userArea?` · ${userArea.name}`:""}</div>
          </div>
        </div>
        {!isMu&&<div style={{background:"rgba(234,88,12,.07)",borderRadius:8,padding:"6px 9px",border:"1px solid rgba(234,88,12,.13)",marginBottom:pPts>0?6:0}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:9,color:"var(--tm)"}}>✓ Confirmed</span><span style={{fontFamily:"var(--fm)",fontWeight:800,color:"var(--sf3)",fontSize:12}}>⭐ {cPts.toLocaleString("en-IN")}</span></div>
        </div>}
        {pPts>0&&!isMu&&<div style={{background:"rgba(245,158,11,.07)",borderRadius:8,padding:"6px 9px",border:"1px solid rgba(245,158,11,.17)"}}><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:9,color:"var(--go3)"}}>⏳ Pending</span><span style={{fontFamily:"var(--fm)",fontWeight:700,color:"var(--go3)",fontSize:11}}>+{pPts}</span></div></div>}
        {isMu&&<div style={{background:"rgba(139,92,246,.08)",borderRadius:8,padding:"7px 9px",border:"1px solid rgba(139,92,246,.2)"}}><div style={{display:"flex",alignItems:"center",gap:6}}><div style={{width:6,height:6,borderRadius:"50%",background:"var(--rd5)",animation:"pulse 1s infinite"}}/><span style={{fontSize:11,color:"var(--pu3)",fontWeight:700}}>{DELHI_BINS.filter(b=>b.level>80).length} Critical Alerts</span></div></div>}
      </div>
      <nav style={{flex:1,padding:"7px 0",overflowY:"auto"}}>
        {nav.map(item=>(
          <div key={item.id} className={`nav-item${page===item.id?" active":""}${item.mu?" mu":""}`} onClick={()=>{setPage(item.id);onClose();}}>
            <span style={{fontSize:15}}>{item.icon}</span>
            <span style={{flex:1}}>{item.label}</span>
            {item.tag&&<span style={{fontSize:8,fontWeight:800,background:"var(--sf5)",color:"#fff",borderRadius:5,padding:"2px 6px",letterSpacing:1}}>{item.tag}</span>}
            {item.id==="dashboard"&&pendN>0&&!isMu&&<span style={{width:16,height:16,borderRadius:"50%",background:"var(--go4)",color:"var(--bg9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:800}}>{pendN}</span>}
          </div>
        ))}
      </nav>
      <div style={{padding:"10px 12px",borderTop:"1px solid var(--bs)"}}>
        <div style={{display:"flex",alignItems:"center",gap:6,padding:"7px 10px",background:`rgba(${isMu?"139,92,246":"16,185,129"},.06)`,borderRadius:8,border:`1px solid rgba(${isMu?"139,92,246":"16,185,129"},.13)`}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:isMu?"var(--pu5)":"var(--gr4)",animation:"pulse 2s infinite"}}/>
          <span style={{fontSize:11,color:isMu?"var(--pu3)":"var(--gr4)",fontWeight:600}}>All Systems Live</span>
        </div>
        <div style={{fontSize:7,color:"var(--tm)",textAlign:"center",marginTop:6,fontFamily:"var(--fm)"}}>MoHUA · MCD Delhi · Swachh Bharat</div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function WasteLoop() {
  const [screen,   setScreen]   = useState("landing");
  const [authPreRole,setAuthPR] = useState(null);
  const [role,     setRole]     = useState("citizen");
  const [page,     setPage]     = useState("dashboard");

  const [cPts,  setCPts]  = useState(2840);
  const [pPts,  setPPts]  = useState(0);
  const [pSess, setPSess] = useState([]);
  const [actSess,setAS]   = useState(null);

  const [confetti,  setConfetti]  = useState(false);
  const [sbOpen,    setSbOpen]    = useState(false);
  const [userArea,  setUserArea]  = useState(null);
  const [showLoc,   setShowLoc]   = useState(false);
  const [showAuth,  setShowAuth]  = useState(false);

  const blast = () => { setConfetti(true); setTimeout(()=>setConfetti(false),3000); };

  const doAuth = r => {
    setRole(r); setScreen("app"); setShowAuth(false); setAuthPR(null);
    setPage(r==="municipality"?"muni":"dashboard");
    setShowLoc(true); blast();
  };

  const handleVerify = (wasteResult, instant) => {
    if(instant){ setCPts(p=>p+(wasteResult.points||WASTE_META[wasteResult.category]?.pts||5)); blast(); return; }
    const pts=wasteResult.points||WASTE_META[wasteResult.category]?.pts||5;
    const bin=userArea?nearbyBins(userArea.lat,userArea.lng,1)[0]:DELHI_BINS[0];
    const sess={id:genId(),token:genToken(),wasteResult,pendingPoints:pts,assignedBin:bin,createdAt:Date.now(),expiresAt:Date.now()+3600*1000};
    setPSess(p=>[...p,sess]); setPPts(p=>p+pts); setAS(sess); setPage("verify");
  };

  const onSuccess = sess => {
    setCPts(p=>p+sess.pendingPoints+Math.round(sess.pendingPoints*.2));
    setPPts(p=>Math.max(0,p-sess.pendingPoints));
    setPSess(p=>p.filter(s=>s.id!==sess.id));
    setAS(null); blast(); setTimeout(()=>setPage("dashboard"),400);
  };
  const onFail = sess => {
    setPPts(p=>Math.max(0,p-sess.pendingPoints));
    setPSess(p=>p.filter(s=>s.id!==sess.id));
    setAS(null);
  };

  const pName={dashboard:"Dashboard",scan:"AI Scan",iot:"IoT Bins",route:"Route Planner",muni:"Hotspot Command",rewards:"Rewards",settings:"Settings",verify:"Verification"}[page]||"Dashboard";

  const renderPage = () => {
    if(page==="verify"&&actSess) return <VerifyFlow session={actSess} onSuccess={onSuccess} onFailure={onFail} onBack={()=>{setAS(null);setPage("dashboard");}}/>;
    switch(page){
      case "muni":     return <MuniDashboard userArea={userArea}/>;
      case "route":    return <RouteAssigner userArea={userArea} onBack={()=>setPage("dashboard")}/>;
      case "scan":     return <ScanPage onVerify={handleVerify} userArea={userArea}/>;
      case "iot":      return <IoTPage userArea={userArea}/>;
      case "rewards":  return <RewardsPage cPts={cPts} pPts={pPts} onRedeem={pts=>setCPts(p=>Math.max(0,p-pts))}/>;
      case "settings": return <SettingsPage role={role} userArea={userArea} onSetArea={()=>setShowLoc(true)} onLogout={()=>{setScreen("landing");setUserArea(null);setPage("dashboard");}}/>;
      default:
        if(role==="municipality") return <MuniDashboard userArea={userArea}/>;
        if(role==="collector")    return (
          <div style={{paddingBottom:48}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
              <div><h1 style={{fontFamily:"var(--fd)",fontSize:21,fontWeight:800,letterSpacing:-.4,marginBottom:4}}>Fleet Operations</h1><p style={{color:"var(--ts)",fontSize:13}}>DL-01-XX-9988{userArea?` · ${userArea.name}`:""}</p></div>
              <button className="btn btn-bl" onClick={()=>setPage("route")}>🚛 Open Route Planner</button>
            </div>
            <div className="card" style={{marginBottom:16}}>
              <h3 style={{fontFamily:"var(--fd)",fontSize:13,fontWeight:700,marginBottom:12}}>Live Delhi Bin Map — {DELHI_BINS.filter(b=>b.level>80).length} Critical</h3>
              <LeafletMap bins={DELHI_BINS} height={350} zoom={11} flyTo={userArea}/>
            </div>
          </div>
        );
        return <CitizenDash cPts={cPts} pPts={pPts} pendSess={pSess} onContinue={s=>{setAS(s);setPage("verify");}} userArea={userArea} onSetArea={()=>setShowLoc(true)}/>;
    }
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Confetti on={confetti}/>
      {screen==="landing"&&<Landing onSignup={r=>{setAuthPR(r);setShowAuth(true);}}/>}
      {showAuth&&<AuthModal preRole={authPreRole} onClose={()=>{setShowAuth(false);setAuthPR(null);}} onAuth={doAuth}/>}
      {showLoc&&screen==="app"&&<LocationModal onConfirm={area=>{setUserArea(area);setShowLoc(false);}}/>}

      {screen==="app"&&(
        <div style={{display:"flex"}}>
          <Sidebar role={role} page={page} setPage={setPage} cPts={cPts} pPts={pPts} pendN={pSess.length} userArea={userArea} isOpen={sbOpen} onClose={()=>setSbOpen(false)}/>
          {sbOpen&&<div onClick={()=>setSbOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:150,backdropFilter:"blur(4px)"}}/>}
          <div className="main">
            <div className="topbar">
              <div style={{display:"flex",alignItems:"center",gap:11}}>
                <button onClick={()=>setSbOpen(true)} style={{background:"none",border:"none",color:"var(--tp)",cursor:"pointer",fontSize:19,display:"flex",alignItems:"center"}}>☰</button>
                <div>
                  <div style={{fontFamily:"var(--fd)",fontWeight:700,fontSize:13,letterSpacing:-.3}}>{pName}</div>
                  <div style={{fontSize:9,color:"var(--tm)",fontFamily:"var(--fm)"}}>{userArea?`📍 ${userArea.name}, Delhi`:"📍 Delhi"} · {new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</div>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                {pPts>0&&<div onClick={()=>{if(pSess.length){setAS(pSess[0]);setPage("verify");}}} style={{padding:"5px 10px",background:"rgba(245,158,11,.08)",border:"1px solid rgba(245,158,11,.2)",borderRadius:8,display:"flex",alignItems:"center",gap:5,cursor:"pointer"}}>
                  <span style={{fontSize:11}}>⏳</span><span style={{fontFamily:"var(--fm)",fontWeight:700,color:"var(--go3)",fontSize:11}}>+{pPts}</span>
                </div>}
                {role!=="municipality"&&<div style={{padding:"5px 11px",background:"rgba(234,88,12,.08)",border:"1px solid rgba(234,88,12,.17)",borderRadius:8,display:"flex",alignItems:"center",gap:5}}>
                  <span style={{fontSize:12}}>⭐</span><span style={{fontFamily:"var(--fm)",fontWeight:800,color:"var(--sf3)",fontSize:13}}>{cPts.toLocaleString("en-IN")}</span>
                </div>}
                {role==="citizen"&&<button className="btn btn-sf btn-sm" onClick={()=>setPage("scan")}>📷 Scan</button>}
                {role==="collector"&&<button className="btn btn-bl btn-sm" onClick={()=>setPage("route")}>🚛 Route</button>}
                {role==="municipality"&&<button className="btn btn-pu btn-sm" onClick={()=>setPage("muni")}>🔥 Hotspots</button>}
                <div onClick={()=>setPage("settings")} style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,var(--sf5),var(--bl7))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--fd)",fontWeight:800,cursor:"pointer",fontSize:11}}>P</div>
              </div>
            </div>
            <div style={{padding:"24px 26px 0"}}>{renderPage()}</div>
          </div>
        </div>
      )}
    </>
  );
}